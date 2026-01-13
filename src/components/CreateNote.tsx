import toast from "react-hot-toast";
import { useDispatch } from "react-redux";
import { addNoteAsync } from "../redux/noteSlice";
import { useState } from "react";
import type { AppDispatch } from "../redux/store";

function CreateNote() {
  const dispatch = useDispatch<AppDispatch>();

  const [newNote, setNewNote] = useState({
    title: "",
    content: "",
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!newNote.title.trim()) {
      toast.error("Lütfen bir başlık girin");
      return;
    }
    dispatch(addNoteAsync(newNote));
    toast.success("Not oluşturuldu!");
    setNewNote({ title: "", content: "" });
  };

  return (
    <div className="create-note-container">
      <h2 className="create-note-title">Yeni Not Oluştur</h2>
      <form onSubmit={handleSubmit} className="create-note-form">
        <div className="form-group">
          <label className="form-label">Başlık</label>
          <input
            type="text"
            name="title"
            onChange={(e) => setNewNote({ ...newNote, title: e.target.value })}
            placeholder="Notun başlığını yazın..."
            value={newNote.title}
            className="form-input"
          />
        </div>
        <div className="form-group">
          <label className="form-label">İçerik</label>
          <textarea
            name="content"
            onChange={(e) =>
              setNewNote({ ...newNote, content: e.target.value })
            }
            placeholder="Düşüncelerinizi buraya not edin..."
            value={newNote.content}
            className="form-textarea"
          />
        </div>
        <button type="submit" className="btn-create">
          Notu Kaydet
        </button>
      </form>
    </div>
  );
}

export default CreateNote;
