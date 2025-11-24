import React, { useState } from "react";
import Categories from "./Categories";
import "./style.css";

function TimeTracker() {

    const [page, setPage] = useState("main");

    
    const [categories, setCategories] = useState([
        "Productive", "Idle", "Socialize", "R&D", "Learning"
    ]);

    const [logs, setLogs] = useState([]);

    const [errorMessage, setErrorMessage] = useState("");

    const [form, setForm] = useState({
        date: "",
        start: "",
        end: "",
        category: "",
        notes: "",
        other: ""
    });

    
    function handleChange(e) {
        setForm({ ...form, [e.target.id]: e.target.value });
    }

    
    function saveLog() {

        if (!form.date || !form.start || !form.end || !form.category) {
            setErrorMessage("Please fill all required fields.");
            return;
        }

        let finalCategory = form.category;

        if (form.category === "other" && form.other.trim() !== "") {
            setCategories([...categories, form.other]);
            finalCategory = form.other;
        }

        const newLog = {
            date: form.date,
            start: form.start,
            end: form.end,
            category: finalCategory,
            notes: form.notes
        };

        setLogs([...logs, newLog]);
        setErrorMessage("");

        setForm({
            date: "",
            start: "",
            end: "",
            category: "",
            notes: "",
            other: ""
        });
    }

    function deleteLog(index) {
        const updated = logs.filter((_, i) => i !== index);
        setLogs(updated);
    }

    
    function editLog(index) {
        const log = logs[index];

        setForm({
            date: log.date,
            start: log.start,
            end: log.end,
            category: log.category,
            notes: log.notes,
            other: ""
        });

        deleteLog(index);
    }

    
    function timeDiff(start, end) {
        const [sh, sm] = start.split(":").map(Number);
        const [eh, em] = end.split(":").map(Number);
        return (eh * 60 + em) - (sh * 60 + sm);
    }

    
    function generateReports() {
        const totals = {};

        logs.forEach((log) => {
            const minutes = timeDiff(log.start, log.end);
            totals[log.category] = (totals[log.category] || 0) + minutes;
        });

        return totals;
    }

    const reports = generateReports();

   

    if (page === "categories") {
        return (
            <div className="page">

               
                <nav className="navbar">
                    <div className="logo">Categories</div>
                </nav>

               
                <Categories
                    categories={categories}
                    setCategories={setCategories}
                />

                <button
                    style={{ marginTop: "20px" }}
                    className="edit-btn"
                    onClick={() => setPage("main")}
                >
                    Back to Tracker
                </button>
            </div>
        );
    }


    return (
        <div>

            <nav className="navbar">
                <div className="logo">TimeTracker</div>

                <ul className="nav-links">
                    <li><a href="#home">Home</a></li>
                    <li><a href="#add">Add Log</a></li>
                    <li><a href="#logs">Logs</a></li>
                    <li><a href="#reports">Reports</a></li>

                  
                    <li>

                    <a 
                        href="#" className="nav-link-btn" onClick={(e) => { e.preventDefault(); setPage("categories");
                        }}
                        >Categories
                    </a>
                </li>

                </ul>
            </nav>

           
            <section id="home" className="page">
                <h1>Welcome to TimeTracker</h1>
                <p>Track how you spend your day across different categories.</p>
            </section>

            <section id="add" className="page">
                <h2>Add Time Log</h2>

                {errorMessage && (
                    <p className="error">{errorMessage}</p>
                )}

                <div className="form-container">

                    <label>Date:</label>
                    <input id="date" type="date" value={form.date} onChange={handleChange} />

                    <label>Start Time:</label>
                    <input id="start" type="time" value={form.start} onChange={handleChange} />

                    <label>End Time:</label>
                    <input id="end" type="time" value={form.end} onChange={handleChange} />

                    <label>Category:</label>
                    <select id="category" value={form.category} onChange={handleChange}>
                        <option value="">Select category</option>

                        {categories.map((cat, index) => (
                            <option key={index} value={cat}>{cat}</option>
                        ))}

                        <option value="other">Other...</option>
                    </select>

                    {form.category === "other" && (
                        <input
                            id="other"
                            type="text"
                            placeholder="Enter new category"
                            value={form.other}
                            onChange={handleChange}
                        />
                    )}

                    <label>Notes:</label>
                    <textarea
                        id="notes"
                        value={form.notes}
                        onChange={handleChange}
                        placeholder="Notes..."
                    ></textarea>

                    <button onClick={saveLog}>Save Log</button>

                </div>
            </section>

            
            <section id="logs" className="page">
                <h2>All Logs</h2>

                {logs.length === 0 ? (
                    <p style={{ color: "#4A6F97", fontStyle: "italic" }}>No logs added yet.</p>
                ) : (
                    logs.map((log, index) => (
                        <div key={index} className="log-card">
                            <p><strong>{log.category}</strong></p>
                            <p>{log.date}</p>
                            <p>{log.start} → {log.end}</p>
                            <p>{log.notes}</p>

                            <div className="log-actions">
                                <button className="edit-btn" onClick={() => editLog(index)}>Edit</button>
                                <button className="delete-btn" onClick={() => deleteLog(index)}>Delete</button>
                            </div>
                        </div>
                    ))
                )}
            </section>

           
            <section id="reports" className="page">
                <h2>Reports</h2>

                {logs.length === 0 ? (
                    <p style={{ color: "#4A6F97", fontStyle: "italic" }}>No reports available yet.</p>
                ) : (
                    Object.keys(reports).map((cat, index) => (
                        <p key={index}>{cat}: {reports[cat]} minutes</p>
                    ))
                )}
            </section>

         
            <footer className="footer">
                <p>© 2025 TimeTracker Internship Project</p>
            </footer>
        </div>
    );
}

export default TimeTracker;
