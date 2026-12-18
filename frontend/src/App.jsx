import React, { useState, useEffect } from 'react';

// Replace with your actual backend API endpoint
const API_BASE_URL = 'http://localhost:5001/api/notes';

export default function NotesApp() {
  // --- State Management ---
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [editingId, setEditingId] = useState(null); // Tracks the ID of the note being edited
  
  // UI & Network States
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);

  // --- 1. READ: Fetch all notes on component mount ---
  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch(API_BASE_URL);
      if (!response.ok) {
        throw new Error(`Failed to fetch notes (Status: ${response.status})`);
      }
      const data = await response.json();
      setNotes(data);
    } catch (err) {
      setError(err.message || 'An error occurred while loading notes.');
    } finally {
      setIsLoading(false);
    }
  };

  // --- 2. CREATE & 3. UPDATE: Handle Form Submission ---
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    setIsSubmitting(true);
    setError(null);

    const notePayload = { title: title.trim(), content: content.trim() };

    try {
      if (editingId) {
        // UPDATE (PUT)
        const response = await fetch(`${API_BASE_URL}/${editingId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(notePayload),
        });

        if (!response.ok) throw new Error('Failed to update note.');
        
        const updatedNote = await response.json();
        setNotes((prevNotes) =>
          prevNotes.map((note) => (note.id === editingId ? updatedNote : note))
        );
        setEditingId(null);
      } else {
        // CREATE (POST)
        const response = await fetch(API_BASE_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(notePayload),
        });

        if (!response.ok) throw new Error('Failed to create note.');

        const createdNote = await response.json();
        setNotes((prevNotes) => [createdNote, ...prevNotes]);
      }

      // Reset form fields
      setTitle('');
      setContent('');
    } catch (err) {
      setError(err.message || 'An error occurred while saving the note.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // --- 4. DELETE: Remove a note ---
  const handleDelete = async (id) => {
    // Optimistic UI update: store previous state in case rollback is needed
    const previousNotes = [...notes];
    setNotes((prevNotes) => prevNotes.filter((note) => note.id !== id));

    try {
      const response = await fetch(`${API_BASE_URL}/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Failed to delete note.');
      }

      // If the user deleted the note they were currently editing, reset the form
      if (editingId === id) {
        handleCancelEdit();
      }
    } catch (err) {
      setError(err.message || 'Could not delete note. Reverting...');
      setNotes(previousNotes); // Rollback on failure
    }
  };

  // --- Helper Functions for Edit Mode ---
  const handleStartEdit = (note) => {
    setEditingId(note.id);
    setTitle(note.title);
    setContent(note.content);
    setError(null);
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setTitle('');
    setContent('');
    setError(null);
  };

  // --- Render ---
  return (
    <div style={styles.container}>
      <h1 style={styles.header}>My Notes</h1>

      {/* Error Banner */}
      {error && (
        <div style={styles.errorBanner}>
          <span>{error}</span>
          <button onClick={() => setError(null)} style={styles.closeBtn}>×</button>
        </div>
      )}

      {/* Create / Edit Form */}
      <form onSubmit={handleSubmit} style={styles.form}>
        <h2 style={styles.subHeader}>
          {editingId ? 'Edit Note' : 'Create a New Note'}
        </h2>
        
        <input
          type="text"
          placeholder="Note Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          disabled={isSubmitting}
          required
          style={styles.input}
        />
        
        <textarea
          placeholder="Write your note here..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          disabled={isSubmitting}
          rows="4"
          required
          style={styles.textarea}
        />

        <div style={styles.buttonGroup}>
          <button 
            type="submit" 
            disabled={isSubmitting} 
            style={styles.primaryBtn}
          >
            {isSubmitting 
              ? 'Saving...' 
              : editingId ? 'Update Note' : 'Add Note'}
          </button>

          {editingId && (
            <button
              type="button"
              onClick={handleCancelEdit}
              disabled={isSubmitting}
              style={styles.secondaryBtn}
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      {/* Notes List */}
      <div style={styles.listContainer}>
        {isLoading ? (
          <p style={styles.statusText}>Loading notes...</p>
        ) : notes.length === 0 ? (
          <p style={styles.statusText}>No notes found. Create one above!</p>
        ) : (
          notes.map((note) => (
            <div key={note.id} style={styles.card}>
              <div style={styles.cardHeader}>
                <h3 style={styles.cardTitle}>{note.title}</h3>
                <div style={styles.cardActions}>
                  <button
                    onClick={() => handleStartEdit(note)}
                    style={styles.editBtn}
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(note.id)}
                    style={styles.deleteBtn}
                  >
                    Delete
                  </button>
                </div>
              </div>
              <p style={styles.cardContent}>{note.content}</p>
              <p style={styles.cardDate}>
  Created: {new Date(note.createdAt).toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "medium",
    timeStyle: "short",
  })}
</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

// --- Clean Inline Styles (No external CSS framework required) ---
const styles = {
  container: {
    maxWidth: '700px',
    margin: '40px auto',
    padding: '0 20px',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    color: '#333',
  },
  header: {
    textAlign: 'center',
    marginBottom: '24px',
  },
  subHeader: {
    margin: '0 0 12px 0',
    fontSize: '1.1rem',
  },
  errorBanner: {
    backgroundColor: '#fee2e2',
    color: '#b91c1c',
    padding: '12px 16px',
    borderRadius: '6px',
    marginBottom: '20px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  closeBtn: {
    background: 'none',
    border: 'none',
    color: '#b91c1c',
    fontSize: '1.2rem',
    cursor: 'pointer',
  },
  form: {
    backgroundColor: '#f9fafb',
    padding: '20px',
    borderRadius: '8px',
    border: '1px solid #e5e7eb',
    marginBottom: '30px',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  input: {
    padding: '10px',
    fontSize: '1rem',
    borderRadius: '4px',
    border: '1px solid #d1d5db',
  },
  textarea: {
    padding: '10px',
    fontSize: '1rem',
    borderRadius: '4px',
    border: '1px solid #d1d5db',
    resize: 'vertical',
  },
  buttonGroup: {
    display: 'flex',
    gap: '10px',
  },
  primaryBtn: {
    padding: '10px 16px',
    backgroundColor: '#2563eb',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontWeight: '600',
  },
  secondaryBtn: {
    padding: '10px 16px',
    backgroundColor: '#e5e7eb',
    color: '#374151',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontWeight: '600',
  },
  listContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  statusText: {
    textAlign: 'center',
    color: '#6b7280',
  },
  card: {
    border: '1px solid #e5e7eb',
    borderRadius: '8px',
    padding: '16px',
    backgroundColor: '#fff',
    boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
  },
  cardHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '8px',
  },
  cardTitle: {
    margin: 0,
    fontSize: '1.15rem',
  },
  cardActions: {
    display: 'flex',
    gap: '8px',
  },
  editBtn: {
    padding: '4px 10px',
    backgroundColor: '#f3f4f6',
    border: '1px solid #d1d5db',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '0.85rem',
  },
  deleteBtn: {
    padding: '4px 10px',
    backgroundColor: '#fee2e2',
    color: '#b91c1c',
    border: '1px solid #fca5a5',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '0.85rem',
  },
  cardContent: {
    margin: 0,
    whiteSpace: 'pre-wrap',
    lineHeight: '1.5',
    color: '#4b5563',
  },
  cardDate: {
    margin: "12px 0",
    fontSize: "12px",
    color: '#9ca3af',
  },
};