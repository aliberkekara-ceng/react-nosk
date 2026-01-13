import type { Task } from "../redux/taskSlice";
import TaskItem from "./TaskItem";
import EmptyState from "./EmptyState";
import Skeleton from "./ui/Skeleton";

interface TaskListProps {
  tasks: Task[];
  isLoading?: boolean;
}

function TaskList({ tasks, isLoading }: TaskListProps) {
  return (
    <div className="task-list">
      {isLoading ? (
        <Skeleton className="skeleton-card" count={4} />
      ) : tasks.length > 0 ? (
        tasks.map((task: Task) => <TaskItem key={task.id} task={task} />)
      ) : (
        <EmptyState
          title="Görev bulunamadı"
          description="Henüz bir görev oluşturmadınız veya arama kriterlerinize uygun görev bulunamadı."
          icon={
            <svg
              width="48"
              height="48"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="9 11 12 14 22 4" />
              <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
            </svg>
          }
        />
      )}
    </div>
  );
}

export default TaskList;
