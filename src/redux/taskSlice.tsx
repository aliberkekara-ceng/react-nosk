import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  fetchTasksFromFirestore,
  addTaskToFirestore,
  deleteTaskFromFirestore,
  updateTaskInFirestore,
  toggleTaskStatusInFirestore,
  linkNoteToTaskInFirestore,
  type Task,
} from "../services/taskService";

// Re-export type for use in other files
export type { Task };

export interface TaskState {
  tasks: Task[];
  loading: boolean;
  error: string | null;
}

const initialState: TaskState = {
  tasks: [],
  loading: false,
  error: null,
};

// 🔥 Async Thunks
export const fetchTasks = createAsyncThunk("tasks/fetchTasks", async () => {
  return await fetchTasksFromFirestore();
});

export const addTaskAsync = createAsyncThunk(
  "tasks/addTask",
  async (task: Omit<Task, "id" | "noteId" | "status" | "createdAt">) => {
    return await addTaskToFirestore(task);
  }
);

export const deleteTaskAsync = createAsyncThunk(
  "tasks/deleteTask",
  async (id: string) => {
    await deleteTaskFromFirestore(id);
    return id;
  }
);

export const updateTaskAsync = createAsyncThunk(
  "tasks/updateTask",
  async (task: Task) => {
    await updateTaskInFirestore(task.id, {
      title: task.title,
      content: task.content,
    });
    return task;
  }
);

export const toggleTaskStatusAsync = createAsyncThunk(
  "tasks/toggleStatus",
  async ({
    id,
    currentStatus,
  }: {
    id: string;
    currentStatus: "active" | "completed";
  }) => {
    await toggleTaskStatusInFirestore(id, currentStatus);
    return {
      id,
      newStatus: currentStatus === "active" ? "completed" : "active",
    };
  }
);

export const addNoteToTaskAsync = createAsyncThunk(
  "tasks/addNoteToTask",
  async ({ taskId, noteId }: { taskId: string; noteId: string }) => {
    await linkNoteToTaskInFirestore(taskId, noteId);
    return { taskId, noteId };
  }
);

// 🎯 Slice
export const taskSlice = createSlice({
  name: "task",
  initialState,
  reducers: {
    clearTasksError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Tasks
      .addCase(fetchTasks.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.loading = false;
        state.tasks = action.payload;
      })
      .addCase(fetchTasks.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.error.message || "Görevler yüklenirken hata oluştu";
      })
      // Add Task
      .addCase(addTaskAsync.fulfilled, (state, action) => {
        state.tasks.push(action.payload);
      })
      // Delete Task
      .addCase(deleteTaskAsync.fulfilled, (state, action) => {
        state.tasks = state.tasks.filter((task) => task.id !== action.payload);
      })
      // Update Task
      .addCase(updateTaskAsync.fulfilled, (state, action) => {
        const task = state.tasks.find((t) => t.id === action.payload.id);
        if (task) {
          task.title = action.payload.title;
          task.content = action.payload.content;
        }
      })
      // Toggle Status
      .addCase(toggleTaskStatusAsync.fulfilled, (state, action) => {
        const task = state.tasks.find((t) => t.id === action.payload.id);
        if (task) {
          task.status = action.payload.newStatus as "active" | "completed";
        }
      })
      // Add Note to Task
      .addCase(addNoteToTaskAsync.fulfilled, (state, action) => {
        const task = state.tasks.find((t) => t.id === action.payload.taskId);
        if (task) {
          task.noteId = action.payload.noteId;
        }
      });
  },
});

export const { clearTasksError } = taskSlice.actions;
export default taskSlice.reducer;
