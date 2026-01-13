import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "../redux/store";
import { closeModal } from "../redux/linkModalSlice";
import { addNoteToTaskAsync } from "../redux/taskSlice";
import { toggleTagTaskAsync, toggleTagNoteAsync } from "../redux/tagSlice";
import toast from "react-hot-toast";

function LinkingModal() {
  const [viewMode, setViewMode] = useState<"initial" | "tasks" | "notes">(
    "initial"
  );
  const notes = useSelector((state: RootState) => state.note.notes);
  const tasks = useSelector((state: RootState) => state.task.tasks);
  const tags = useSelector((state: RootState) => state.tag.tags);
  const { type, isOpen, sourceId } = useSelector(
    (state: RootState) => state.linkModal.modal
  );
  const dispatch = useDispatch<AppDispatch>();

  if (!isOpen || sourceId === null) return null;

  return (
    <div className="modal-overlay" onClick={() => dispatch(closeModal())}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">
            {type === "tag"
              ? "İlişkilendirme Merkezi"
              : type === "task"
              ? "Not Bağla"
              : "Görev Bağla"}
          </h2>
          <button
            className="modal-close-btn"
            onClick={() => dispatch(closeModal())}
          >
            ✕
          </button>
        </div>

        <div className="modal-body">
          {type === "tag" ? (
            viewMode === "initial" ? (
              <div className="modal-tag-actions">
                <button
                  className="btn-create"
                  onClick={() => setViewMode("tasks")}
                >
                  Görevleri Yönet
                </button>
                <button
                  className="btn-create"
                  onClick={() => setViewMode("notes")}
                >
                  Notları Yönet
                </button>
              </div>
            ) : (
              <>
                <button
                  className="modal-back-btn"
                  onClick={() => setViewMode("initial")}
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="19" y1="12" x2="5" y2="12" />
                    <polyline points="12 19 5 12 12 5" />
                  </svg>
                  Geri Dön
                </button>

                {viewMode === "tasks"
                  ? tasks.map((task) => {
                      const currentTag = tags.find((t) => t.id === sourceId);
                      const isLinked = currentTag?.taskIds.includes(task.id);

                      return (
                        <div
                          key={task.id}
                          className={`modal-task-item ${
                            isLinked ? "selected" : ""
                          }`}
                          style={
                            isLinked
                              ? {
                                  borderColor: "var(--primary)",
                                  background: "var(--primary-light)",
                                }
                              : {}
                          }
                        >
                          <div className="modal-task-info">
                            <h3 className="modal-task-title">{task.title}</h3>
                          </div>
                          <button
                            className="btn-link-action"
                            onClick={() => {
                              if (sourceId) {
                                const currentTag = tags.find(
                                  (t) => t.id === sourceId
                                );
                                dispatch(
                                  toggleTagTaskAsync({
                                    tagId: sourceId,
                                    taskId: task.id,
                                    currentTaskIds: currentTag?.taskIds || [],
                                  })
                                );
                                toast.success(
                                  isLinked
                                    ? "Bağlantı kaldırıldı"
                                    : "Etiket bağlandı!"
                                );
                              }
                            }}
                          >
                            {isLinked ? "Unlink" : "Link"}
                          </button>
                        </div>
                      );
                    })
                  : notes.map((note) => {
                      const currentTag = tags.find((t) => t.id === sourceId);
                      const isLinked = currentTag?.noteIds.includes(note.id);

                      return (
                        <div
                          key={note.id}
                          className={`modal-note-item ${
                            isLinked ? "selected" : ""
                          }`}
                          style={
                            isLinked
                              ? {
                                  borderColor: "var(--primary)",
                                  background: "var(--primary-light)",
                                }
                              : {}
                          }
                        >
                          <div className="modal-note-info">
                            <h3 className="modal-note-title">{note.title}</h3>
                          </div>
                          <button
                            className="btn-link-action"
                            onClick={() => {
                              if (sourceId) {
                                const currentTag = tags.find(
                                  (t) => t.id === sourceId
                                );
                                dispatch(
                                  toggleTagNoteAsync({
                                    tagId: sourceId,
                                    noteId: note.id,
                                    currentNoteIds: currentTag?.noteIds || [],
                                  })
                                );
                                toast.success(
                                  isLinked
                                    ? "Bağlantı kaldırıldı"
                                    : "Etiket bağlandı!"
                                );
                              }
                            }}
                          >
                            {isLinked ? "Unlink" : "Link"}
                          </button>
                        </div>
                      );
                    })}
              </>
            )
          ) : (
            <>
              {type === "task" ? (
                notes.length === 0 ? (
                  <p
                    className="no-data"
                    style={{ textAlign: "center", padding: "2rem" }}
                  >
                    Henüz hiç notunuz yok.
                  </p>
                ) : (
                  notes.map((note) => (
                    <div key={note.id} className="modal-note-item">
                      <div className="modal-note-info">
                        <h3 className="modal-note-title">{note.title}</h3>
                        <p className="modal-note-preview">{note.content}</p>
                      </div>
                      <button
                        className="btn-link-action"
                        onClick={() => {
                          dispatch(
                            addNoteToTaskAsync({
                              taskId: sourceId,
                              noteId: note.id,
                            })
                          );
                          toast.success("Not bağlandı!");
                          dispatch(closeModal());
                        }}
                      >
                        Bağla
                      </button>
                    </div>
                  ))
                )
              ) : tasks.length === 0 ? (
                <p
                  className="no-data"
                  style={{ textAlign: "center", padding: "2rem" }}
                >
                  Henüz hiç göreviniz yok.
                </p>
              ) : (
                tasks.map((task) => (
                  <div key={task.id} className="modal-task-item">
                    <div className="modal-task-info">
                      <h3 className="modal-task-title">{task.title}</h3>
                      <p className="modal-task-preview">{task.content}</p>
                    </div>
                    <button
                      className="btn-link-action"
                      onClick={() => {
                        dispatch(
                          addNoteToTaskAsync({
                            taskId: task.id,
                            noteId: sourceId,
                          })
                        );
                        toast.success("Görev bağlandı!");
                        dispatch(closeModal());
                      }}
                    >
                      Bağla
                    </button>
                  </div>
                ))
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default LinkingModal;
