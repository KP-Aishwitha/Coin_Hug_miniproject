import React, { useState, useEffect } from "react";
import "./Memo.css";

const Memo = () => {
  const [memories, setMemories] = useState([]);
  const [selectedPhoto, setSelectedPhoto] = useState(null); // for full view

  // Load saved memories from localStorage
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("memories")) || [];
    setMemories(stored);
  }, []);

  // Delete memory
  const handleDelete = (index) => {
    const updated = memories.filter((_, i) => i !== index);
    setMemories(updated);
    localStorage.setItem("memories", JSON.stringify(updated));
  };

  // Update memory (replace photo)
  const handleUpdate = (index) => {
    const fileInput = document.createElement("input");
    fileInput.type = "file";
    fileInput.accept = "image/*";
    fileInput.onchange = (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
          const updated = [...memories];
          updated[index] = event.target.result;
          setMemories(updated);
          localStorage.setItem("memories", JSON.stringify(updated));
        };
        reader.readAsDataURL(file);
      }
    };
    fileInput.click();
  };

  return (
    <div className="memo-container">
      <h1 className="memo-title">My Memories</h1>
      {memories.length === 0 ? (
        <p className="memo-empty">
          No memories yet. Complete a goal and add one!
        </p>
      ) : (
        <div className="memo-grid">
          {memories.map((photo, index) => (
            <div key={index} className="memo-item">
              <img
                src={photo}
                alt={`memory-${index}`}
                onClick={() => setSelectedPhoto(photo)} // show full view
              />
              <div className="memo-buttons">
                <button onClick={() => handleUpdate(index)}>Update</button>
                <button onClick={() => handleDelete(index)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Full-screen modal for photo preview */}
      {selectedPhoto && (
        <div className="memo-modal" onClick={() => setSelectedPhoto(null)}>
          <span className="memo-close">&times;</span>
          <img src={selectedPhoto} alt="Full view" className="memo-full-img" />
        </div>
      )}
    </div>
  );
};

export default Memo;
