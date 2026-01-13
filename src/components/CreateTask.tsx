import { useDispatch } from "react-redux";
import { useState } from "react";
import { addTaskAsync } from "../redux/taskSlice";
import type { AppDispatch } from "../redux/store";
import toast from "react-hot-toast";

function CreateTask() {
  const dispatch = useDispatch<AppDispatch>();

  const [newTask, setNewTask] = useState({
    title: "",
    content: "",
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (newTask.title.trim()) {
      dispatch(addTaskAsync(newTask));
      toast.success("Görev listeye eklendi!");
      setNewTask({ title: "", content: "" });
    } else {
      toast.error("Lütfen görev başlığı girin");
    }
  };

  return (
    <div className="create-note-container">
      <h2 className="create-note-title">Yeni Görev Tanımla</h2>
      <form onSubmit={handleSubmit} className="create-note-form">
        <div className="form-group">
          <label className="form-label">Görev Başlığı</label>
          <input
            onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
            name="title"
            type="text"
            value={newTask.title}
            placeholder="Ne yapılması gerekiyor?"
            className="form-input"
          />
        </div>
        <div className="form-group">
          <label className="form-label">Açıklama (Opsiyonel)</label>
          <textarea
            onChange={(e) =>
              setNewTask({ ...newTask, content: e.target.value })
            }
            name="content"
            value={newTask.content}
            placeholder="Görev hakkında detaylı bilgi..."
            className="form-textarea"
          />
        </div>
        <button type="submit" className="btn-create">
          Görevi Ekle
        </button>
      </form>
    </div>
  );
}

export default CreateTask;
