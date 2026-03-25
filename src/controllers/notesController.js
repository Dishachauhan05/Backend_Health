import { supabase } from "../config/supabaseClient.js";

// ✅ Save patient data
export const createNote = async (req, res) => {
    try {
        const { text, patient_id } = req.body;

        if (!text || !patient_id) {
            return res.status(400).json({ error: "text & patient_id required" });
        }

        const { error } = await supabase
            .from("notes")
            .insert([
                {
                    patient_id,
                    conversation_text: text,
                },
            ]);

        if (error) throw error;

        res.json({ message: "Saved successfully" });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// ✅ Get patient history
export const getNotes = async (req, res) => {
    try {
        const { patient_id } = req.params;

        const { data, error } = await supabase
            .from("notes")
            .select("*")
            .eq("patient_id", patient_id)
            .order("created_at", { ascending: false });

        if (error) throw error;

        res.json(data);

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};