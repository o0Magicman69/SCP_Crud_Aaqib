import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "./supabase";

const emptyRecord = {
    Item: "",
    Class: "",
    Description: "",
    Image: "",
    Containment: "",
};

export default function AdminPanel() {
    const navigate = useNavigate();
    const [newRecord, setNewRecord] = useState(emptyRecord);
    const [status, setStatus] = useState("");

    useEffect(() => {
        setStatus("");
    }, []);

    const addRecord = async () => {
        if (!newRecord.Item.trim()) {
            setStatus("Item is required.");
            return;
        }

        const { data, error } = await supabase.from("SCP").insert([newRecord]).select();
        if (error) {
            console.error("Error adding record:", error);
            setStatus("Failed to add record.");
            return;
        }

        // Navigate to the new record's detail page
        if (data && data.length > 0) {
            navigate(`/item/${data[0].id}`);
        }
    };

    return (
        <div className="home-content admin-panel">
            <h1 className="home-title">Admin Panel</h1>
            <p className="home-subtitle">Add new SCP records here. Update and delete are on the home cards.</p>
            {status ? <p className="home-status">{status}</p> : null}

            <h2>Add New Record</h2>
            <div className="admin-form-grid">
                <input placeholder="Item" value={newRecord.Item} onChange={(e) => setNewRecord({ ...newRecord, Item: e.target.value })} />
                <input placeholder="Class" value={newRecord.Class} onChange={(e) => setNewRecord({ ...newRecord, Class: e.target.value })} />
                <input placeholder="Image URL" value={newRecord.Image} onChange={(e) => setNewRecord({ ...newRecord, Image: e.target.value })} />
                <textarea placeholder="Description" value={newRecord.Description} onChange={(e) => setNewRecord({ ...newRecord, Description: e.target.value })} />
                <textarea placeholder="Containment" value={newRecord.Containment} onChange={(e) => setNewRecord({ ...newRecord, Containment: e.target.value })} />
            </div>
            <button className="scp-card-link" onClick={addRecord}>Add Record</button>
        </div>
    );
}