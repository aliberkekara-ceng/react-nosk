import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  fetchNotesFromFirestore,
  addNoteToFirestore,
  deleteNoteFromFirestore,
  updateNoteInFirestore,
  toggleNoteStatusInFirestore,
  type Note,
} from "../services/noteService";

// Re-export type for use in other files
export type { Note };

export interface NotesState {
  notes: Note[];
  loading: boolean;
  error: string | null;
}

const initialState: NotesState = {
  notes: [],
  loading: false,
  error: null,
};

// 🔥 Async Thunks
export const fetchNotes = createAsyncThunk("notes/fetchNotes", async () => {
  return await fetchNotesFromFirestore();
});

export const addNoteAsync = createAsyncThunk(
  "notes/addNote",
  async (note: Omit<Note, "id" | "status" | "createdAt">) => {
    return await addNoteToFirestore(note);
  }
);

export const deleteNoteAsync = createAsyncThunk(
  "notes/deleteNote",
  async (id: string) => {
    await deleteNoteFromFirestore(id);
    return id;
  }
);

export const updateNoteAsync = createAsyncThunk(
  "notes/updateNote",
  async (note: Note) => {
    await updateNoteInFirestore(note.id, {
      title: note.title,
      content: note.content,
    });
    return note;
  }
);

export const toggleNoteStatusAsync = createAsyncThunk(
  "notes/toggleStatus",
  async ({
    id,
    currentStatus,
  }: {
    id: string;
    currentStatus: "active" | "completed";
  }) => {
    await toggleNoteStatusInFirestore(id, currentStatus);
    return {
      id,
      newStatus: currentStatus === "active" ? "completed" : "active",
    };
  }
);

// 🎯 Slice
export const notesSlice = createSlice({
  name: "notes",
  initialState,
  reducers: {
    // Senkron aksiyonlar (ihtiyaç halinde)
    clearNotesError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Notes
      .addCase(fetchNotes.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchNotes.fulfilled, (state, action) => {
        state.loading = false;
        state.notes = action.payload;
      })
      .addCase(fetchNotes.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Notlar yüklenirken hata oluştu";
      })
      // Add Note
      .addCase(addNoteAsync.fulfilled, (state, action) => {
        state.notes.push(action.payload);
      })
      // Delete Note
      .addCase(deleteNoteAsync.fulfilled, (state, action) => {
        state.notes = state.notes.filter((note) => note.id !== action.payload);
      })
      // Update Note
      .addCase(updateNoteAsync.fulfilled, (state, action) => {
        const note = state.notes.find((n) => n.id === action.payload.id);
        if (note) {
          note.title = action.payload.title;
          note.content = action.payload.content;
        }
      })
      // Toggle Status
      .addCase(toggleNoteStatusAsync.fulfilled, (state, action) => {
        const note = state.notes.find((n) => n.id === action.payload.id);
        if (note) {
          note.status = action.payload.newStatus as "active" | "completed";
        }
      });
  },
});

export const { clearNotesError } = notesSlice.actions;
export default notesSlice.reducer;
