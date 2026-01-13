import type { Task } from "../redux/taskSlice";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../redux/store";
import { deleteTaskAsync, toggleTaskStatusAsync } from "../redux/taskSlice";
import { openModal } from "../redux/linkModalSlice";
import { openSidePanel } from "../redux/sidePanelSlice";
import toast from "react-hot-toast";

interface TaskProps {
  task: Task;
}

function TaskItem({ task }: TaskProps) {
  const dispatch = useDispatch<AppDispatch>();

  const hasLinkedNote = useSelector(
    (state: RootState) => state.note.notes
  ).some((n) => n.id === task.noteId);
  const tagsCount = useSelector((state: RootState) => state.tag.tags).filter(
    (tag) => tag.taskIds.includes(task.id)
  ).length;

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    dispatch(deleteTaskAsync(task.id));
    toast.error("Görev silindi", { icon: "🗑️" });
  };

  const handleToggleStatus = (e: React.MouseEvent) => {
    e.stopPropagation();
    dispatch(
      toggleTaskStatusAsync({ id: task.id, currentStatus: task.status })
    );
    toast.success(
      task.status === "active"
        ? "Görev tamamlandı! 🎉"
        : "Görev beklemeye alındı"
    );
  };

  const handleLink = (e: React.MouseEvent) => {
    e.stopPropagation();
    dispatch(openModal({ type: "task", id: task.id }));
  };

  return (
    <div
      className="task-card note-card"
      style={{
        opacity: task.status === "completed" ? 0.75 : 1,
      }}
      onClick={() => dispatch(openSidePanel({ id: task.id, type: "task" }))}
    >
      <div className="card-top">
        <div
          className={`status-badge ${task.status}`}
          onClick={handleToggleStatus}
          title="Durumu değiştirmek için tıkla"
        >
          {task.status === "active" ? "Bekliyor" : "Tamamlandı"}
        </div>
      </div>

      <div className="card-body">
        <h3
          className="note-card-title"
          style={{
            textDecoration:
              task.status === "completed" ? "line-through" : "none",
          }}
        >
          {task.title}
        </h3>
        <p className="note-card-content">{task.content}</p>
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
          {hasLinkedNote && (
            <div className="meta-badge" title="Bağlı Not">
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
              </svg>{" "}
              1
            </div>
          )}
          <div className="meta-date">
            {new Intl.DateTimeFormat("tr-TR", {
              day: "2-digit",
              month: "2-digit",
              year: "numeric",
            }).format(new Date(task.createdAt))}
          </div>
        </div>

        <div className="card-actions">
          <button className="icon-btn" title="Not Bağla" onClick={handleLink}>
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

export default TaskItem;
