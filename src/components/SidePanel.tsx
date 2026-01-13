import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../redux/store";
import { closeSidePanel } from "../redux/sidePanelSlice";
import { toggleTaskStatusAsync, type Task } from "../redux/taskSlice";
import { toggleNoteStatusAsync, type Note } from "../redux/noteSlice";
import { type Tag } from "../redux/tagSlice";
import toast from "react-hot-toast";

function SidePanel() {
  const dispatch = useDispatch<AppDispatch>();
  const { isOpen, itemId, itemType } = useSelector(
    (state: RootState) => state.sidePanel
  );

  const notes = useSelector((state: RootState) => state.note.notes);
  const tasks = useSelector((state: RootState) => state.task.tasks);
  const tags = useSelector((state: RootState) => state.tag.tags);

  if (!isOpen || itemId === null) return null;

  const item =
    itemType === "note"
      ? notes.find((n) => n.id === itemId)
      : itemType === "task"
      ? tasks.find((t) => t.id === itemId)
      : tags.find((t) => t.id === itemId);

  if (!item) return null;

  // Type Guards
  const isNote = (_: Note | Task | Tag): _ is Note => itemType === "note";
  const isTask = (_: Note | Task | Tag): _ is Task => itemType === "task";
  const isTag = (_: Note | Task | Tag): _ is Tag => itemType === "tag";

  const handleToggleStatus = () => {
    if (isTask(item)) {
      dispatch(
        toggleTaskStatusAsync({ id: item.id, currentStatus: item.status })
      );
      toast.success(
        item.status === "active"
          ? "Görev tamamlandı! 🎉"
          : "Görev beklemeye alındı"
      );
    } else if (isNote(item)) {
      dispatch(
        toggleNoteStatusAsync({ id: item.id, currentStatus: item.status })
      );
      toast.success(
        item.status === "active" ? "Not arşivlendi" : "Not aktif yapıldı"
      );
    }
  };

  const itemTags = tags.filter((tag) =>
    isNote(item)
      ? tag.noteIds.includes(item.id)
      : isTask(item)
      ? tag.taskIds.includes(item.id)
      : false
  );

  const linkedNotes = isTag(item)
    ? notes.filter((n) => item.noteIds.includes(n.id))
    : isTask(item) && item.noteId
    ? notes.filter((n) => n.id === item.noteId)
    : [];

  const linkedTasks = isTag(item)
    ? tasks.filter((t) => item.taskIds.includes(t.id))
    : isNote(item)
    ? tasks.filter((t) => t.noteId === item.id)
    : [];

  const pendingTasks = linkedTasks.filter((t) => t.status === "active");
  const completedTasks = linkedTasks.filter((t) => t.status === "completed");

  return (
    <div
      className="side-panel-overlay"
      onClick={() => dispatch(closeSidePanel())}
    >
      <div
        className="side-panel-container"
        onClick={(e) => e.stopPropagation()}
      >
        <div className={`side-panel-header ${itemType}-card`}>
          <button
            className="panel-close-btn"
            onClick={() => dispatch(closeSidePanel())}
          >
            ✕
          </button>
          {!isTag(item) ? (
            <div
              className={`status-badge ${(item as Note | Task).status}`}
              onClick={handleToggleStatus}
              title="Durumu değiştirmek için tıkla"
            >
              {(item as Note | Task).status === "active"
                ? isTask(item)
                  ? "Bekliyor"
                  : "Aktif"
                : isTask(item)
                ? "Tamamlandı"
                : "Arşiv"}
            </div>
          ) : (
            <div className="status-badge">ETİKET</div>
          )}
        </div>

        <div className="side-panel-content">
          <h2 className="panel-title">
            {isTag(item) ? `#${item.name}` : (item as Note | Task).title}
          </h2>
          <div className="panel-divider"></div>
          <p className="panel-description">
            {isTag(item)
              ? `${item.name} etiketi ile ilişkili tüm notlar ve görevler aşağıda listelenmiştir.`
              : (item as Note | Task).content}
          </p>

          {!isTag(item) && (
            <div className="panel-section">
              <h4 className="section-subtitle">Etiketler</h4>
              <div className="tags-container">
                {itemTags.length > 0 ? (
                  itemTags.map((tag) => (
                    <span key={tag.id} className="tag-badge">
                      #{tag.name}
                    </span>
                  ))
                ) : (
                  <span className="no-data">Henüz etiket eklenmemiş.</span>
                )}
              </div>
            </div>
          )}

          <div className="panel-section">
            <h4 className="section-subtitle">
              {isNote(item)
                ? "Bağlı Görevler"
                : isTask(item)
                ? "Bağlı Not"
                : "İlişkili ÖĞELER"}
            </h4>

            <div className="linked-list">
              {isTag(item) && (
                <div className="task-group">
                  <div className="task-group-label">
                    Bağlı Notlar ({linkedNotes.length})
                  </div>
                  {linkedNotes.length > 0 ? (
                    linkedNotes.map((n) => (
                      <div key={n.id} className="linked-panel-item note-link">
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          style={{ marginRight: "6px" }}
                        >
                          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                        </svg>
                        {n.title}
                      </div>
                    ))
                  ) : (
                    <span className="no-data">Bağlı not yok.</span>
                  )}
                </div>
              )}

              {(isNote(item) || isTag(item)) && (
                <>
                  {linkedTasks.length === 0 ? (
                    !isTag(item) && (
                      <span className="no-data">Bağlı görev bulunamadı.</span>
                    )
                  ) : (
                    <>
                      {pendingTasks.length > 0 && (
                        <div className="task-group">
                          <div className="task-group-label">
                            Bekleyen Görevler ({pendingTasks.length})
                          </div>
                          {pendingTasks.map((t) => (
                            <div
                              key={t.id}
                              className="linked-panel-item pending"
                              onClick={() => {
                                dispatch(
                                  toggleTaskStatusAsync({
                                    id: t.id,
                                    currentStatus: t.status,
                                  })
                                );
                                toast.success("Görev tamamlandı! 🎉");
                              }}
                            >
                              <svg
                                width="14"
                                height="14"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                style={{ marginRight: "8px", opacity: 0.6 }}
                              >
                                <circle cx="12" cy="12" r="10" />
                              </svg>
                              {t.title}
                            </div>
                          ))}
                        </div>
                      )}

                      {completedTasks.length > 0 && (
                        <div className="task-group">
                          <div className="task-group-label">
                            Tamamlanan Görevler ({completedTasks.length})
                          </div>
                          {completedTasks.map((t) => (
                            <div
                              key={t.id}
                              className="linked-panel-item completed"
                              onClick={() => {
                                dispatch(
                                  toggleTaskStatusAsync({
                                    id: t.id,
                                    currentStatus: t.status,
                                  })
                                );
                                toast.success("Görev beklemeye alındı");
                              }}
                            >
                              <svg
                                width="14"
                                height="14"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                style={{ marginRight: "8px" }}
                              >
                                <polyline points="9 11 12 14 22 4" />
                                <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
                              </svg>
                              <s>{t.title}</s>
                            </div>
                          ))}
                        </div>
                      )}
                    </>
                  )}
                </>
              )}

              {isTask(item) && (
                <>
                  {linkedNotes.length > 0 ? (
                    linkedNotes.map((linked) => (
                      <div
                        key={linked.id}
                        className="linked-panel-item note-link"
                      >
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          style={{ marginRight: "6px" }}
                        >
                          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                        </svg>
                        {linked.title}
                      </div>
                    ))
                  ) : (
                    <span className="no-data">Bağlı not bulunamadı.</span>
                  )}
                </>
              )}
            </div>
          </div>
        </div>

        <div className="side-panel-footer">
          <small>ID: {item.id}</small>
        </div>
      </div>
    </div>
  );
}

export default SidePanel;
