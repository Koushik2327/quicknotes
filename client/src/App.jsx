import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import NoteForm from "./components/NoteForm";
import NoteCard from "./components/NoteCard";
import {
  getNotes,
  createNote,
  updateNote,
  deleteNote,
} from "./services/api";
import "./App.css";

function App() {
  const [notes, setNotes] = useState([]);
  const [editingNote, setEditingNote] = useState(null);
  const [search, setSearch] = useState("");

  const fetchNotes = async () => {
    try {
      const response = await getNotes();
      setNotes(response.data);
    } catch (error) {
      console.error("Error fetching notes:", error);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const handleSave = async (noteData) => {
    try {
      if (editingNote) {
        await updateNote(editingNote._id, noteData);
        setEditingNote(null);
      } else {
        await createNote(noteData);
      }

      fetchNotes();
    } catch (error) {
      console.error("Error saving note:", error);
      alert("Could not save the note. Please try again.");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this note?")) {
      return;
    }

    try {
      await deleteNote(id);
      fetchNotes();
    } catch (error) {
      console.error("Error deleting note:", error);
      alert("Could not delete the note.");
    }
  };

  const filteredNotes = notes.filter((note) =>
    note.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <Navbar />

      <main className="container">
        <NoteForm
          onSave={handleSave}
          editingNote={editingNote}
          onCancel={() => setEditingNote(null)}
        />

        <section className="notes-section">
          <h2>Your Notes ({filteredNotes.length})</h2>

          <input
            className="search-input"
            type="text"
            placeholder="Search notes by title..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <div className="notes-grid">
            {filteredNotes.length > 0 ? (
              filteredNotes.map((note) => (
                <NoteCard
                  key={note._id}
                  note={note}
                  onEdit={setEditingNote}
                  onDelete={handleDelete}
                />
              ))
            ) : (
              <p>No notes found. Create your first note!</p>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;