import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "../redux/store";
import { 
  addTaskAsync, 
  deleteTaskAsync, 
  updateTaskAsync, 
  toggleTaskStatusAsync,
  addNoteToTaskAsync,
  type Task 
} from "../redux/taskSlice";
import { selectFilteredTasks } from "../redux/selectors";

export const useTasks = () => {
  const dispatch = useDispatch<AppDispatch>();
  const filteredTasks = useSelector(selectFilteredTasks);
  const allTasks = useSelector((state: RootState) => state.task.tasks);
  const loading = useSelector((state: RootState) => state.task.loading);
  const error = useSelector((state: RootState) => state.task.error);

  const handleAddTask = (task: Omit<Task, "id" | "noteId" | "status" | "createdAt">) => {
    dispatch(addTaskAsync(task));
  };

  const handleDeleteTask = (id: string) => {
    dispatch(deleteTaskAsync(id));
  };

  const handleUpdateTask = (task: Task) => {
    dispatch(updateTaskAsync(task));
  };

  const handleToggleStatus = (id: string, currentStatus: "active" | "completed") => {
    dispatch(toggleTaskStatusAsync({ id, currentStatus }));
  };

  const handleAddNoteToTask = (taskId: string, noteId: string) => {
    dispatch(addNoteToTaskAsync({ taskId, noteId }));
  };

  return {
    tasks: filteredTasks,
    allTasks,
    loading,
    error,
    addTask: handleAddTask,
    deleteTask: handleDeleteTask,
    updateTask: handleUpdateTask,
    toggleTaskStatus: handleToggleStatus,
    addNoteToTask: handleAddNoteToTask,
  };
};
