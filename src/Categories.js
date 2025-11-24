import React, { useState } from "react";
import "./style.css";

function Categories() {

    const [categories, setCategories] = useState([
        "Productive",
        "Idle",
        "Socialize",
        "R&D",
        "Learning"
    ]);

    const [newCat, setNewCat] = useState("");
    const [editIndex, setEditIndex] = useState(null);
    const [editValue, setEditValue] = useState("");
    const [errorMessage, setErrorMessage] = useState("");

    /* ADD CATEGORY */
    function addCategory() {
        if (newCat.trim() === "") {
            setErrorMessage("Please enter a category name.");
            return;
        }

        if (categories.includes(newCat.trim())) {
            setErrorMessage("Category already exists.");
            return;
        }

        setCategories([...categories, newCat]);
        setNewCat("");
        setErrorMessage("");
    }

    /* DELETE CATEGORY */
    function deleteCategory(index) {
        const updated = categories.filter((_, i) => i !== index);
        setCategories(updated);
    }

    /* ENABLE EDIT MODE */
    function startEdit(index) {
        setEditIndex(index);
        setEditValue(categories[index]);
    }

    /* SAVE EDIT */
    function saveEdit() {
        if (editValue.trim() === "") {
            setErrorMessage("Category name cannot be empty.");
            return;
        }

        const updated = [...categories];
        updated[editIndex] = editValue;
        setCategories(updated);

        setEditIndex(null);
        setEditValue("");
        setErrorMessage("");
    }

    return (
        <div className="page" id="categories">

            <h2>Manage Categories</h2>

            {errorMessage && (
                <p className="error">{errorMessage}</p>
            )}

            {/* ADD CATEGORY */}
            <div className="form-container" style={{ marginTop: "20px" }}>
                <label>Add New Category:</label>
                <input
                    type="text"
                    value={newCat}
                    onChange={(e) => setNewCat(e.target.value)}
                    placeholder="Category name..."
                />

                <button onClick={addCategory}>Add Category</button>
            </div>

            <h3 style={{ marginTop: "30px", color: "#2F5D8A" }}>Existing Categories</h3>

            {categories.length === 0 ? (
                <p style={{ color: "#4A6F97", fontStyle: "italic" }}>
                    No categories available.
                </p>
            ) : (
                <div style={{ width: "100%", maxWidth: "450px" }}>

                    {categories.map((cat, index) => (
                        <div key={index} className="log-card" style={{ padding: "12px" }}>
                            
                            {editIndex === index ? (
                                <>
                                    <input
                                        type="text"
                                        value={editValue}
                                        onChange={(e) => setEditValue(e.target.value)}
                                        style={{ width: "100%", marginBottom: "10px" }}
                                    />
                                    <button
                                        className="edit-btn"
                                        onClick={saveEdit}
                                    >
                                        Save
                                    </button>
                                </>
                            ) : (
                                <>
                                    <p><strong>{cat}</strong></p>

                                    <div className="log-actions">
                                        <button
                                            className="edit-btn"
                                            onClick={() => startEdit(index)}
                                        >
                                            Edit
                                        </button>

                                        <button
                                            className="delete-btn"
                                            onClick={() => deleteCategory(index)}
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </>
                            )}
                        </div>
                    ))}

                </div>
            )}

        </div>
    );
}

export default Categories;
