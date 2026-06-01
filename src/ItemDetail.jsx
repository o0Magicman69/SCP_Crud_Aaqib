import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { supabase } from "./supabase";

export default function ItemDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [itemDetail, setItemDetail] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const [status, setStatus] = useState("");
    const [editDraft, setEditDraft] = useState({
        Item: "",
        Class: "",
        Description: "",
        Image: "",
        Containment: "",
    });

    useEffect(() => {
        // Load the selected SCP file from Supabase when page/id changes.
        const fetchItemDetails = async () => {
            const { data, error } = await supabase.from("SCP").select("*").eq("id", id).single();
            if (error) {
                console.error("Error fetching item:", error);
            } else {
                setItemDetail(data);
                setEditDraft({
                    Item: data.Item || "",
                    Class: data.Class || "",
                    Description: data.Description || "",
                    Image: data.Image || "",
                    Containment: data.Containment || "",
                });
            }
        };
        fetchItemDetails();
    }, [id]);

    // Save edited values back to Supabase and refresh what is shown on screen.
    const handleUpdate = async () => {
        if (!editDraft.Item.trim()) {
            setStatus("Item name is required.");
            return;
        }

        const { error } = await supabase.from("SCP").update(editDraft).eq("id", id);
        if (error) {
            console.error("Error updating item:", error);
            setStatus("Failed to update record.");
            return;
        }

        setItemDetail((current) => ({ ...current, ...editDraft }));
        setIsEditing(false);
        setStatus("Record updated.");
    };

    // Delete this file from Supabase and return to the home page.
    const handleDelete = async () => {
        const shouldDelete = window.confirm("Delete this SCP record?");
        if (!shouldDelete) {
            return;
        }

        const { error } = await supabase.from("SCP").delete().eq("id", id);
        if (error) {
            console.error("Error deleting item:", error);
            setStatus("Failed to delete record.");
            return;
        }

        navigate("/");
    };

    return (
        <div className="detail-page">
            {itemDetail ? (
                <div className="detail-card">
                    {itemDetail.Image && (
                        <img
                            className="detail-image"
                            src={itemDetail.Image}
                            alt={itemDetail.Item}
                        />
                    )}
                    <div className="detail-body">
                        {status ? <p className="detail-status">{status}</p> : null}

                        {isEditing ? (
                            <div className="detail-edit-grid">
                                <input
                                    value={editDraft.Item}
                                    onChange={(e) => setEditDraft({ ...editDraft, Item: e.target.value })}
                                    placeholder="Item"
                                />
                                <input
                                    value={editDraft.Class}
                                    onChange={(e) => setEditDraft({ ...editDraft, Class: e.target.value })}
                                    placeholder="Class"
                                />
                                <input
                                    value={editDraft.Image}
                                    onChange={(e) => setEditDraft({ ...editDraft, Image: e.target.value })}
                                    placeholder="Image URL"
                                />
                                <textarea
                                    value={editDraft.Description}
                                    onChange={(e) => setEditDraft({ ...editDraft, Description: e.target.value })}
                                    placeholder="Description"
                                />
                                <textarea
                                    value={editDraft.Containment}
                                    onChange={(e) => setEditDraft({ ...editDraft, Containment: e.target.value })}
                                    placeholder="Containment Procedures"
                                />
                                <div>
                                    <button className="scp-card-link" onClick={handleUpdate}>Save</button>
                                    <button className="scp-card-link scp-card-cancel" onClick={() => setIsEditing(false)}>Cancel</button>
                                </div>
                            </div>
                        ) : (
                            <>
                                <p className="detail-class">{itemDetail.Class || "Unclassified"}</p>
                                <h1 className="detail-title">{itemDetail.Item}</h1>

                                <div className="detail-section">
                                    <h2 className="detail-section-heading">Description</h2>
                                    <p>{itemDetail.Description}</p>
                                </div>

                                <div className="detail-section">
                                    <h2 className="detail-section-heading">Containment Procedures</h2>
                                    <p>{itemDetail.Containment}</p>
                                </div>

                                <div className="detail-actions">
                                    <button className="scp-card-link scp-card-edit" onClick={() => setIsEditing(true)}>Update</button>
                                    <button className="scp-card-link scp-card-delete" onClick={handleDelete}>Delete</button>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            ) : (
                <p className="detail-loading">Loading SCP file...</p>
            )}
        </div>
    );
}