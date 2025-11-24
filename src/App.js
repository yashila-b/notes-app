import { useState, useEffect } from 'react';
import { nanoid } from 'nanoid';

export default function NotesApp() {
  const [notes, setNotes] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [newNoteText, setNewNoteText] = useState('');
  const [showSaved, setShowSaved] = useState(false);

  // Load notes from localStorage
  useEffect(() => {
    const stored = localStorage.getItem('notes');
    if (stored) {
      setNotes(JSON.parse(stored));
    }
  }, []);

  // Auto-save notes to localStorage
  useEffect(() => {
    if (notes.length > 0 || localStorage.getItem('notes')) {
      localStorage.setItem('notes', JSON.stringify(notes));
      setShowSaved(true);
    }
  }, [notes]);

  // Hide "Saved" after 1.5 seconds
  useEffect(() => {
    if (showSaved) {
      const timer = setTimeout(() => {
        setShowSaved(false);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [showSaved]);

  const addNote = () => {
    if (newNoteText.trim()) {
      const newNote = {
        id: nanoid(),
        text: newNoteText
      };
      setNotes([...notes, newNote]);
      setNewNoteText('');
    }
  };

  const deleteNote = (id) => {
    setNotes(notes.filter(note => note.id !== id));
  };

  const filteredNotes = notes.filter(note =>
    note.text.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold text-gray-800">My Notes</h1>
          {showSaved && (
            <span className="text-green-600 font-medium flex items-center gap-1">
              Saved ✔
            </span>
          )}
        </div>

        {/* Search Box */}
        <div className="mb-6">
          <input
            type="text"
            placeholder="Search notes"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {/* Notes List */}
        <div className="space-y-3">
          {filteredNotes.length === 0 ? (
            <p className="text-gray-800 text-center py-8">
              {searchQuery ? 'No notes found' : 'No notes yet. Start by adding one!'}
            </p>
          ) : (
            filteredNotes.map(note => (
              <div
                key={note.id}
                className="bg-yellow-100 p-4 rounded-lg border border-gray-200 flex justify-between items-start group hover:bg-gray-100 transition-colors"
              >
                <p className="text-gray-800 flex-1">{note.text}</p>
                <button
                  onClick={() => deleteNote(note.id)}
                  className="ml-4 text-red-500 hover:text-red-700 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  ✕
                </button>
              </div>
            ))
          )}
        </div>

        {notes.length > 0 && (
          <p className="text-sm text-gray-500 mt-4 text-center">
            {notes.length} note{notes.length !== 1 ? 's' : ''} total
          </p>
        )}

        {/* Add Note Section */}
        <div className="mb-6">
          <textarea
            placeholder="Write a new note..."
            value={newNoteText}
            onChange={(e) => setNewNoteText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && e.ctrlKey) {
                addNote();
              }
            }}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none h-24"
          />
          <button
            onClick={addNote}
            className="mt-2 px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-500 transition-colors font-medium"
          >
            Add Note
          </button>
        </div>

      </div>
    </div>
  );
}