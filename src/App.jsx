import React, { useEffect, useState } from "react";

function App() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem("notes");
    return saved ? JSON.parse(saved) : [];
  });
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  const addNote = () => {
    if (!title.trim() || !description.trim()) return;

    const newNote = {
      id: crypto.randomUUID(),
      title,
      description,
    };
    setNotes((prev) => [...prev, newNote]);

    setTitle("");
    setDescription("");
  };
  const deleteNote = (id) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  };

  const startEdit = (note) => {
    setEditingId(note.id);
    setEditTitle(note.title);
    setEditDescription(note.description);
  };

  const editNote = () => {
    if (!editTitle.trim() || !editDescription.trim()) return;

    setNotes((prev) =>
      prev.map((note) =>
        note.id === editingId
          ? { ...note, title: editTitle, description: editDescription }
          : note
      )
    );

    // Clear edit mode
    setEditingId(null);
    setEditTitle("");
    setEditDescription("");
  };

  return (
    <div className="min-h-screen p-4 flex flex-col items-center">
      {/* TITLE */}
      <h1 className="text-3xl font-bold text-black text-center mt-4">
        Welcome to Simple<span>Notes</span>......
      </h1>

      {/* ADD NOTES SECTION */}
      <div className="rounded-md p-4 bg-purple-300 mt-6 shadow-lg w-full max-w-3xl">
        <h2 className="text-2xl font-semibold pb-2">Add Notes</h2>

        <h3 className="text-lg font-medium mt-2">Title</h3>
        <input
          name="title"
          value={editingId ? editTitle : title}
          id="title"
          placeholder="Enter note's title..."
          className="w-full mt-1 bg-gray-50 p-2 font-medium border border-purple-400 rounded-md"
          onChange={(e) =>
            editingId ? setEditTitle(e.target.value) : setTitle(e.target.value)
          }
        />

        <h3 className="text-lg font-medium mt-4">Description</h3>
        <textarea
          name="description"
          value={editingId ? editDescription : description}
          id="description"
          placeholder="Enter the description"
          className="w-full h-28 mt-1 bg-gray-50 p-2 font-medium border border-purple-400 rounded-md"
          onChange={(e) =>
            editingId
              ? setEditDescription(e.target.value)
              : setDescription(e.target.value)
          }
        />

        <button
          className="rounded-lg px-6 py-2 mt-4 text-lg font-medium bg-black text-amber-50 shadow-md"
          onClick={editingId ? editNote : addNote}
        >
          {editingId ? "Update" : "Add"}
        </button>
      </div>

      {/* NOTES COLLECTION SECTION */}
      <div className="w-full max-w-4xl mt-10">
        <h2 className="text-2xl font-bold mb-4">My Notes</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {notes.map((note) => (
            <div
              key={note.id}
              className="relative p-4 bg-gray-50 shadow-lg rounded-md"
            >
              {/* ICONS TOP RIGHT */}
              <div className="absolute top-2 right-2 flex gap-2">
                <span
                  className="material-symbols-outlined cursor-pointer text-gray-700 hover:text-black"
                  onClick={() => startEdit(note)}
                >
                  edit
                </span>
                <span
                  className="material-symbols-outlined cursor-pointer text-red-600 hover:text-red-800"
                  onClick={() => deleteNote(note.id)}
                >
                  delete
                </span>
              </div>

              {/* CONTENT */}
              <h3 className="text-xl font-semibold mt-6">{note.title}</h3>
              <p className="text-gray-700 mt-2">{note.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
