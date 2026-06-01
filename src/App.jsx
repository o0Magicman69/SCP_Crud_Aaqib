import { useEffect, useState } from "react";
import { BrowserRouter as Router, Link, Route, Routes } from "react-router-dom";

import ItemDetail from "./ItemDetail";
import AdminPanel from "./AdminPanel";
import Navmenu from "./NavMenu";
import { supabase } from "./supabase";

function HomePage() {
  const [scpItems, setScpItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [status, setStatus] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editDraft, setEditDraft] = useState({
    Item: "",
    Class: "",
    Description: "",
    Image: "",
  });

  useEffect(() => {
    const fetchScpItems = async () => {
      const { data, error } = await supabase
        .from("SCP")
        .select("id, Item, Description, Image, Class")
        .order("id", { ascending: true });

      if (error) {
        console.error("Error loading home cards:", error);
      } else {
        setScpItems(data || []);
      }

      setIsLoading(false);
    };

    fetchScpItems();
  }, []);

  const deleteFromHome = async (id) => {
    const shouldDelete = window.confirm("Delete this SCP record?");
    if (!shouldDelete) {
      return;
    }

    const { error } = await supabase.from("SCP").delete().eq("id", id);
    if (error) {
      console.error("Error deleting from cards:", error);
      setStatus("Failed to delete record.");
      return;
    }

    setScpItems((currentItems) => currentItems.filter((item) => item.id !== id));
    setStatus("Record deleted.");
  };

  const startEdit = (item) => {
    setEditingId(item.id);
    setEditDraft({
      Item: item.Item || "",
      Class: item.Class || "",
      Description: item.Description || "",
      Image: item.Image || "",
    });
  };

  const cancelEdit = () => {
    setEditingId(null);
  };

  const saveEditOnCard = async (id) => {
    if (!editDraft.Item.trim()) {
      setStatus("Item is required.");
      return;
    }

    const { error } = await supabase.from("SCP").update(editDraft).eq("id", id);
    if (error) {
      console.error("Error updating from cards:", error);
      setStatus("Failed to update record.");
      return;
    }

    setScpItems((currentItems) =>
      currentItems.map((item) => (item.id === id ? { ...item, ...editDraft } : item))
    );
    setEditingId(null);
    setStatus("Record updated.");
  };

  return (
    <div className="home-content">
      <h1 className="home-title">Welcome to the SCP Database</h1>
      <p className="home-subtitle">Browse all records below and open any file for full details.</p>
      {status ? <p className="home-status">{status}</p> : null}

      {isLoading ? (
        <p className="home-status">Loading SCP records...</p>
      ) : scpItems.length === 0 ? (
        <p className="home-status">No SCP records found.</p>
      ) : (
        <section className="home-grid" aria-label="Featured SCP files">
          {scpItems.map((item) => (
            <article key={item.id} className="scp-card">
              {item.Image ? (
                <img className="scp-card-image" src={item.Image} alt={item.Item} />
              ) : (
                <div className="scp-card-image scp-card-image-placeholder">No image</div>
              )}
              <div className="scp-card-body">
                {editingId === item.id ? (
                  <div className="scp-card-edit-grid">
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
                    <div>
                      <button className="scp-card-link" onClick={() => saveEditOnCard(item.id)}>Save</button>
                      <button className="scp-card-link scp-card-cancel" onClick={cancelEdit}>Cancel</button>
                    </div>
                  </div>
                ) : (
                  <>
                    <p className="scp-card-class">{item.Class || "Unclassified"}</p>
                    <h2>{item.Item}</h2>
                    <p className="scp-card-preview">{item.Description || "No description available."}</p>
                    <Link to={`/item/${item.id}`} className="scp-card-link">Open file</Link>
                    <button className="scp-card-link scp-card-edit" onClick={() => startEdit(item)}>Update</button>
                    <button className="scp-card-link scp-card-delete" onClick={() => deleteFromHome(item.id)}>Delete</button>
                  </>
                )}
              </div>
            </article>
          ))}
        </section>
      )}
    </div>
  );
}

function App() {


  return (
    <Router>
      <Navmenu />
      <Routes>
        <Route path="/" element={<HomePage />} />
        
        <Route path="/item/:id" element={<ItemDetail />} />
        <Route path="/admin" element={<AdminPanel />} />
      </Routes>
    </Router>

  )
}

export default App
