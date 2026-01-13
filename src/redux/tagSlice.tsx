import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  fetchTagsFromFirestore,
  addTagToFirestore,
  deleteTagFromFirestore,
  toggleTagTaskInFirestore,
  toggleTagNoteInFirestore,
  type Tag,
} from "../services/tagService";

// Re-export type for use in other files
export type { Tag };

export interface TagsState {
  tags: Tag[];
  loading: boolean;
  error: string | null;
}

const initialState: TagsState = {
  tags: [],
  loading: false,
  error: null,
};

// 🔥 Async Thunks
export const fetchTags = createAsyncThunk("tags/fetchTags", async () => {
  return await fetchTagsFromFirestore();
});

export const addTagAsync = createAsyncThunk(
  "tags/addTag",
  async (tag: Omit<Tag, "id" | "taskIds" | "noteIds">) => {
    return await addTagToFirestore(tag);
  }
);

export const deleteTagAsync = createAsyncThunk(
  "tags/deleteTag",
  async (id: string) => {
    await deleteTagFromFirestore(id);
    return id;
  }
);

export const toggleTagTaskAsync = createAsyncThunk(
  "tags/toggleTagTask",
  async ({
    tagId,
    taskId,
    currentTaskIds,
  }: {
    tagId: string;
    taskId: string;
    currentTaskIds: string[];
  }) => {
    const newTaskIds = await toggleTagTaskInFirestore(
      tagId,
      taskId,
      currentTaskIds
    );
    return { tagId, newTaskIds };
  }
);

export const toggleTagNoteAsync = createAsyncThunk(
  "tags/toggleTagNote",
  async ({
    tagId,
    noteId,
    currentNoteIds,
  }: {
    tagId: string;
    noteId: string;
    currentNoteIds: string[];
  }) => {
    const newNoteIds = await toggleTagNoteInFirestore(
      tagId,
      noteId,
      currentNoteIds
    );
    return { tagId, newNoteIds };
  }
);

// 🎯 Slice
const tagSlice = createSlice({
  name: "tags",
  initialState,
  reducers: {
    clearTagsError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Tags
      .addCase(fetchTags.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTags.fulfilled, (state, action) => {
        state.loading = false;
        state.tags = action.payload;
      })
      .addCase(fetchTags.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.error.message || "Etiketler yüklenirken hata oluştu";
      })
      // Add Tag
      .addCase(addTagAsync.fulfilled, (state, action) => {
        state.tags.push(action.payload);
      })
      // Delete Tag
      .addCase(deleteTagAsync.fulfilled, (state, action) => {
        state.tags = state.tags.filter((tag) => tag.id !== action.payload);
      })
      // Toggle Tag Task
      .addCase(toggleTagTaskAsync.fulfilled, (state, action) => {
        const tag = state.tags.find((t) => t.id === action.payload.tagId);
        if (tag) {
          tag.taskIds = action.payload.newTaskIds;
        }
      })
      // Toggle Tag Note
      .addCase(toggleTagNoteAsync.fulfilled, (state, action) => {
        const tag = state.tags.find((t) => t.id === action.payload.tagId);
        if (tag) {
          tag.noteIds = action.payload.newNoteIds;
        }
      });
  },
});

export const { clearTagsError } = tagSlice.actions;
export default tagSlice.reducer;
