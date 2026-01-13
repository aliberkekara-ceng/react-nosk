import type { Tag } from "../redux/tagSlice";
import { useDispatch } from "react-redux";
import { deleteTagAsync } from "../redux/tagSlice";
import { openModal } from "../redux/linkModalSlice";
import { openSidePanel } from "../redux/sidePanelSlice";
import type { AppDispatch } from "../redux/store";
import toast from "react-hot-toast";

function TagItem({ tag }: { tag: Tag }) {
  const dispatch = useDispatch<AppDispatch>();

  const tasksCount = tag.taskIds.length;
  const notesCount = tag.noteIds.length;

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    dispatch(deleteTagAsync(tag.id));
    toast.error("Etiket silindi", { icon: "🗑️" });
  };

  const handleLink = (e: React.MouseEvent) => {
    e.stopPropagation();
    dispatch(openModal({ type: "tag", id: tag.id }));
  };

  return (
    <div
      className="tag-card note-card"
      onClick={() => dispatch(openSidePanel({ id: tag.id, type: "tag" }))}
    >
      <div className="card-top">
        <div className="status-badge active">ETİKET</div>
      </div>

      <div className="card-body">
        <h3 className="note-card-title">#{tag.name}</h3>
        <p className="note-card-content">
          Bu etiket {notesCount} not ve {tasksCount} görev ile
          ilişkilendirilmiş. Detaylar için tıkla.
        </p>
      </div>

      <div className="card-footer">
        <div className="meta-info">
          {notesCount > 0 && (
            <div className="meta-badge" title="Bağlı Not Sayısı">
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
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
              {notesCount}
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
        </div>

        <div className="card-actions">
          <button
            className="icon-btn"
            title="İlişkilendir"
            onClick={handleLink}
          >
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

export default TagItem;
