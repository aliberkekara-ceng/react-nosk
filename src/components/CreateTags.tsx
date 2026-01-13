import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addTagAsync } from "../redux/tagSlice";
import toast from "react-hot-toast";
import type { AppDispatch } from "../redux/store";

function CreateTags() {
  const [newTag, setNewTag] = useState("");
  const dispatch = useDispatch<AppDispatch>();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setNewTag(e.target.value);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (newTag.trim()) {
      dispatch(addTagAsync({ name: newTag }));
      toast.success("Etiket oluşturuldu!");
      setNewTag("");
    } else {
      toast.error("Lütfen etiket ismi girin");
    }
  };

  return (
    <div className="create-note-container">
      <h2 className="create-note-title">Yeni Etiket Oluştur</h2>
      <form onSubmit={handleSubmit} className="create-note-form">
        <input
          value={newTag}
          onChange={handleChange}
          type="text"
          placeholder="Etiket ismi..."
          className="form-input"
        />
        <button type="submit" className="btn-create">
          Ekle
        </button>
      </form>
    </div>
  );
}

export default CreateTags;
