import { supabase } from "../config/supabaseClient.js";


export const uploadRecord = async (req, res) => {
    try {
        const { patient_id, description, recording_text } = req.body;
        let report_url = req.body.report_url || null;

        if (!patient_id) {
            return res.status(400).json({ error: "patient_id is required" });
        }


        if (req.files) {
            const uploadFileToSupabase = async (fileObj, folder) => {
                const safeName = fileObj.originalname.replace(/[^a-zA-Z0-9.-]/g, "_");
                const uniqueFileName = `${patient_id}-${Date.now()}-${safeName}`;
                const filePath = `${folder}/${uniqueFileName}`;

                const { data, error } = await supabase.storage
                    .from("patient_files")
                    .upload(filePath, fileObj.buffer, {
                        contentType: fileObj.mimetype
                    });

                if (error) throw error;


                const { data: publicData } = supabase.storage
                    .from("patient_files")
                    .getPublicUrl(filePath);

                return publicData.publicUrl;
            };


            if (req.files.pdf && req.files.pdf[0]) {
                report_url = await uploadFileToSupabase(req.files.pdf[0], "reports");
            }
        }

        const { data, error } = await supabase
            .from("patient_records")
            .insert([
                {
                    patient_id,
                    recording_text: recording_text || null, // Storing raw text instead of URL
                    report_url: report_url || null,
                    description: description || null,
                },
            ])
            .select();

        if (error) throw error;

        res.status(201).json({ message: "Record saved successfully", record: data[0] });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};


export const getPatientHistory = async (req, res) => {
    try {

        const patient_id = req.params.patient_id || req.query.patient_id;

        if (!patient_id) {
            return res.status(400).json({ error: "patient_id is required" });
        }

        const { data, error } = await supabase
            .from("patient_records")
            .select("*")
            .eq("patient_id", patient_id)
            .order("created_at", { ascending: false });

        if (error) throw error;

        res.json(data);

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
