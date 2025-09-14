import { useState, useEffect } from 'react';

export default function Notes() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('/api/notes', {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`,
      },
    })
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setNotes(data);
        } else {
          setError(data.error || 'Failed to load notes');
        }
      })
      .catch(err => setError(err.message));
  }, []);

  async function handleAddNote(e) {
    e.preventDefault();
    setError(null);

    const res = await fetch('/api/notes', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${localStorage.getItem('token')}`,
      },
      body: JSON.stringify({ title, content }),
    });

    const data = await res.json();
    if (!res.ok) {
      setError(data.error);
    } else {
      setNotes([data, ...notes]);
      setTitle('');
      setContent('');
    }
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Your Notes</h1>

      <form onSubmit={handleAddNote} style={styles.form}>
        <input
          style={styles.input}
          placeholder="Title"
          value={title}
          onChange={e => setTitle(e.target.value)}
          required
        />
        <textarea
          style={{ ...styles.input, height: '100px' }}
          placeholder="Content"
          value={content}
          onChange={e => setContent(e.target.value)}
          required
        />
        <button type="submit" style={styles.button}>
          Add Note
        </button>
      </form>

      {error && <p style={styles.error}>{error}</p>}

      <ul style={styles.noteList}>
        {notes.map(note => (
          <li key={note.id} style={styles.noteItem}>
            <h3 style={styles.noteTitle}>{note.title}</h3>
            <p style={styles.noteContent}>{note.content}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: '700px',
    margin: '40px auto',
    padding: '20px',
    fontFamily: 'Arial, sans-serif',
    background: '#f9f9f9',
    borderRadius: '10px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
  },
  heading: {
    textAlign: 'center',
    marginBottom: '20px',
    color: '#333',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    marginBottom: '20px',
  },
  input: {
    padding: '10px',
    marginBottom: '10px',
    border: '1px solid #ddd',
    borderRadius: '6px',
    fontSize: '14px',
  },
  button: {
    padding: '10px',
    backgroundColor: '#0070f3',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: 'bold',
  },
  error: {
    color: 'red',
    textAlign: 'center',
    marginTop: '10px',
  },
  noteList: {
    listStyle: 'none',
    padding: 0,
  },
  noteItem: {
    background: '#fff',
    border: '1px solid #eee',
    borderRadius: '6px',
    padding: '15px',
    marginBottom: '10px',
    boxShadow: '0 2px 6px rgba(0,0,0,0.05)',
  },
  noteTitle: {
    margin: 0,
    color: '#0070f3',
  },
  noteContent: {
    margin: '8px 0 0',
    color: '#444',
  },
};
