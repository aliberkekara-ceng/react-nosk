import type { Note } from "../redux/noteSlice";
import { useDispatch, useSelector } from "react-redux";
import { deleteNoteAsync, toggleNoteStatusAsync } from "../redux/noteSlice";
import { openModal } from "../redux/linkModalSlice";
import type { RootState, AppDispatch } from "../redux/store";
import { openSidePanel } from "../redux/sidePanelSlice";
import toast from "react-hot-toast";

interface NoteProps {
  note: Note;
}

function NoteItem({ note }: NoteProps) {
  const dispatch = useDispatch<AppDispatch>();

  const tasksCount = useSelector((state: RootState) => state.task.tasks).filter(
    (task) => task.noteId === note.id
  ).length;
  const tagsCount = useSelector((state: RootState) => state.tag.tags).filter(
    (tag) => tag.noteIds.includes(note.id)
  ).length;

  const handleToggleStatus = (e: React.MouseEvent) => {
    e.stopPropagation();
    dispatch(
      toggleNoteStatusAsync({ id: note.id, currentStatus: note.status })
    );
    toast.success(
      note.status === "active" ? "Not arşivlendi" : "Not aktif yapıldı"
    );
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    dispatch(deleteNoteAsync(note.id));
    toast.error("Not silindi", { icon: "🗑️" });
  };

  const handleLink = (e: React.MouseEvent) => {
    e.stopPropagation();
    dispatch(openModal({ type: "note", id: note.id }));
  };

  return (
    <div
      className="note-card"
      style={{
        opacity: note.status === "completed" ? 0.75 : 1,
      }}
      onClick={() => dispatch(openSidePanel({ id: note.id, type: "note" }))}
    >
      <div className="card-top">
        <div
          className={`status-badge ${note.status}`}
          onClick={handleToggleStatus}
          title="Durumu değiştirmek için tıkla"
        >
          {note.status === "active" ? "Aktif" : "Arşiv"}
        </div>
      </div>

      <div className="card-body">
        <h3 className="note-card-title">{note.title}</h3>
        <p className="note-card-content">{note.content}</p>
      </div>

      <div className="card-footer">
        <div className="meta-info">
          {tagsCount > 0 && (
            <div className="meta-badge" title="Etiket Sayısı">
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 2H2v10l9.29 9.29c.94.94 2.48.94 3.42 0l6.58-6.58c.94-.94.94-2.48 0-3.42L12 2Z" />
                <path d="M7 7h.01" />
              </svg>
              {tagsCount}
            </div>
          )}
          {tasksCount > 0 && (
            <div className="meta-badge" title="Bağlı Görev Sayısı">
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="9 11 12 14 22 4" />
                <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
              </svg>
              {tasksCount}
            </div>
          )}
          <div className="meta-date">
            {new Intl.DateTimeFormat("tr-TR", {
              day: "2-digit",
              month: "2-digit",
              year: "numeric",
            }).format(new Date(note.createdAt))}
          </div>
        </div>

        <div className="card-actions">
          <button className="icon-btn" title="Görev Bağla" onClick={handleLink}>
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          <button
            className="icon-btn delete-btn"
            title="Sil"
            onClick={handleDelete}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

export default NoteItem;
