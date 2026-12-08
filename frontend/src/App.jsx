import { useEffect, useState } from "react";
import axios from "axios";
import {
  Plus,
  Trash2,
  StickyNote,
  Pencil,
  Check,
  X,
  Search,
  Pin,
} from "lucide-react";

const API_URL = "http://localhost:5001/api/notes";

function formatDate(dateString) {
  if (!dateString) return "";
  return new Date(dateString).toLocaleString([], {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

function App() {
  const [notes, setNotes] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editContent, setEditContent] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchNotes = async () => {
    try {
      setError("");
      const res = await axios.get(API_URL);
      setNotes(res.data);
    } catch (err) {
      setError(
        "Could not load notes. Make sure the backend is running on port 5001."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const handleCreateNote = async (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    try {
      setError("");
      const res = await axios.post(API_URL, {
        title: title.trim(),
        content: content.trim(),
      });
      setNotes((prev) =>
        [res.data, ...prev].sort(
          (a, b) =>
            Number(b.isPinned) - Number(a.isPinned) ||
            new Date(b.createdAt) - new Date(a.createdAt)
        )
      );
      setTitle("");
      setContent("");
    } catch (err) {
      setError("Failed to create note.");
    }
  };

  const startEditing = (note) => {
    setEditingId(note._id);
    setEditTitle(note.title);
    setEditContent(note.content);
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditTitle("");
    setEditContent("");
  };

  const handleUpdateNote = async (id) => {
    if (!editTitle.trim() || !editContent.trim()) return;

    try {
      setError("");
      const res = await axios.put(`${API_URL}/${id}`, {
        title: editTitle.trim(),
        content: editContent.trim(),
      });
      setNotes((prev) =>
        prev.map((note) => (note._id === id ? res.data : note))
      );
      cancelEditing();
    } catch (err) {
      setError("Failed to update note.");
    }
  };

  const handleTogglePin = async (note) => {
    try {
      setError("");
      const res = await axios.put(`${API_URL}/${note._id}`, {
        isPinned: !note.isPinned,
      });
      setNotes((prev) =>
        prev
          .map((item) => (item._id === note._id ? res.data : item))
          .sort(
            (a, b) =>
              Number(b.isPinned) - Number(a.isPinned) ||
              new Date(b.createdAt) - new Date(a.createdAt)
          )
      );
    } catch (err) {
      setError("Failed to toggle pin.");
    }
  };

  const handleDeleteNote = async (id) => {
    try {
      setError("");
      await axios.delete(`${API_URL}/${id}`);
      setNotes((prev) => prev.filter((note) => note._id !== id));
    } catch (err) {
      setError("Failed to delete note.");
    }
  };

  const filteredNotes = notes.filter((note) => {
    const q = searchQuery.toLowerCase();
    return (
      note.title.toLowerCase().includes(q) ||
      note.content.toLowerCase().includes(q)
    );
  });

  return (
    <div
      style={{
        maxWidth: "820px",
        margin: "40px auto",
        padding: "0 20px",
        fontFamily: "system-ui, -apple-system, sans-serif",
        color: "#1f2937",
      }}
    >
      <header
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "12px",
          marginBottom: "24px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <StickyNote size={28} />
          <h1 style={{ margin: 0, fontSize: "28px" }}>ThinkBoard</h1>
        </div>
        <span style={{ fontSize: "14px", color: "#6b7280" }}>
          {notes.length} {notes.length === 1 ? "note" : "notes"}
        </span>
      </header>

      <form
        onSubmit={handleCreateNote}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "12px",
          padding: "20px",
          border: "1px solid #e5e7eb",
          borderRadius: "12px",
          backgroundColor: "#f9fafb",
          marginBottom: "24px",
        }}
      >
        <input
          type="text"
          placeholder="Note title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{
            padding: "10px 12px",
            fontSize: "16px",
            borderRadius: "8px",
            border: "1px solid #d1d5db",
            backgroundColor: "#fff",
          }}
        />
        <textarea
          placeholder="Write your note content..."
          rows={4}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          style={{
            padding: "10px 12px",
            fontSize: "16px",
            borderRadius: "8px",
            border: "1px solid #d1d5db",
            backgroundColor: "#fff",
            resize: "vertical",
          }}
        />
        <button
          type="submit"
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px",
            padding: "10px 16px",
            fontSize: "15px",
            fontWeight: 600,
            color: "#fff",
            backgroundColor: "#111827",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            width: "fit-content",
          }}
        >
          <Plus size={18} />
          Add Note
        </button>
      </form>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          padding: "8px 12px",
          border: "1px solid #d1d5db",
          borderRadius: "8px",
          marginBottom: "20px",
          backgroundColor: "#fff",
        }}
      >
        <Search size={18} color="#6b7280" />
        <input
          type="text"
          placeholder="Search notes by title or content..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{
            width: "100%",
            border: "none",
            outline: "none",
            fontSize: "15px",
          }}
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery("")}
            title="Clear search"
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              display: "flex",
              padding: "2px",
            }}
          >
            <X size={16} color="#6b7280" />
          </button>
        )}
      </div>

      {error && (
        <p style={{ color: "#dc2626", fontWeight: 500, marginBottom: "16px" }}>
          {error}
        </p>
      )}

      {loading ? (
        <p style={{ color: "#6b7280" }}>Loading notes...</p>
      ) : filteredNotes.length === 0 ? (
        <p style={{ color: "#6b7280" }}>
          {searchQuery
            ? "No notes match your search."
            : "No notes yet. Add your first note above!"}
        </p>
      ) : (
        <div style={{ display: "grid", gap: "16px" }}>
          {filteredNotes.map((note) => (
            <div
              key={note._id}
              style={{
                border: note.isPinned
                  ? "1px solid #111827"
                  : "1px solid #e5e7eb",
                borderRadius: "12px",
                padding: "16px",
                backgroundColor: note.isPinned ? "#fffbeb" : "#fff",
                boxShadow: "0 1px 2px rgba(0, 0, 0, 0.04)",
              }}
            >
              {editingId === note._id ? (
                <div
                  style={{ display: "flex", flexDirection: "column", gap: "10px" }}
                >
                  <input
                    type="text"
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    style={{
                      padding: "8px 10px",
                      fontSize: "16px",
                      borderRadius: "8px",
                      border: "1px solid #d1d5db",
                    }}
                  />
                  <textarea
                    rows={3}
                    value={editContent}
                    onChange={(e) => setEditContent(e.target.value)}
                    style={{
                      padding: "8px 10px",
                      fontSize: "16px",
                      borderRadius: "8px",
                      border: "1px solid #d1d5db",
                    }}
                  />
                  <div style={{ display: "flex", gap: "8px" }}>
                    <button
                      onClick={() => handleUpdateNote(note._id)}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "6px",
                        padding: "8px 12px",
                        borderRadius: "8px",
                        border: "none",
                        backgroundColor: "#111827",
                        color: "#fff",
                        cursor: "pointer",
                      }}
                    >
                      <Check size={16} />
                      Save
                    </button>
                    <button
                      onClick={cancelEditing}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "6px",
                        padding: "8px 12px",
                        borderRadius: "8px",
                        border: "1px solid #d1d5db",
                        backgroundColor: "#fff",
                        cursor: "pointer",
                      }}
                    >
                      <X size={16} />
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    gap: "16px",
                  }}
                >
                  <div>
                    <h2 style={{ margin: "0 0 6px 0", fontSize: "20px" }}>
                      {note.title}
                    </h2>
                    <p style={{ margin: "0 0 10px 0", whiteSpace: "pre-wrap" }}>
                      {note.content}
                    </p>
                    {note.createdAt && (
                      <small style={{ color: "#6b7280" }}>
                        {formatDate(note.createdAt)}
                      </small>
                    )}
                  </div>
                  <div style={{ display: "flex", gap: "8px", flexShrink: 0 }}>
                    <button
                      onClick={() => handleTogglePin(note)}
                      title={note.isPinned ? "Unpin note" : "Pin note"}
                      style={{
                        padding: "8px",
                        borderRadius: "8px",
                        border: "1px solid #d1d5db",
                        backgroundColor: note.isPinned ? "#fef3c7" : "#fff",
                        cursor: "pointer",
                      }}
                    >
                      <Pin size={16} />
                    </button>
                    <button
                      onClick={() => startEditing(note)}
                      title="Edit note"
                      style={{
                        padding: "8px",
                        borderRadius: "8px",
                        border: "1px solid #d1d5db",
                        backgroundColor: "#fff",
                        cursor: "pointer",
                      }}
                    >
                      <Pencil size={16} />
                    </button>
                    <button
                      onClick={() => handleDeleteNote(note._id)}
                      title="Delete note"
                      style={{
                        padding: "8px",
                        borderRadius: "8px",
                        border: "1px solid #fecaca",
                        backgroundColor: "#fef2f2",
                        color: "#dc2626",
                        cursor: "pointer",
                      }}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;