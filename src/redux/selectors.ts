import { createSelector } from "@reduxjs/toolkit";
import type { RootState } from "./store";
import type { Task } from "./taskSlice";
import type { Note } from "./noteSlice";

const selectAllTasks = (state: RootState) => state.task.tasks;
const selectAllNotes = (state: RootState) => state.note.notes;
const selectAllTags = (state: RootState) => state.tag.tags;
const selectSearchQuery = (state: RootState) => state.filter.searchQuery;
const selectStatusFilter = (state: RootState) => state.filter.status;
const selectSortBy = (state: RootState) => state.filter.sortBy;

export const selectFilteredTags = createSelector(
  [selectAllTags, selectSearchQuery],
  (tags, searchQuery) => {
    return tags
      .filter((tag) =>
        tag.name.toLowerCase().includes(searchQuery.toLowerCase())
      )
      .sort((a, b) => a.name.localeCompare(b.name));
  }
);

export const selectFilteredTasks = createSelector(
  [selectAllTasks, selectSearchQuery, selectStatusFilter, selectSortBy],
  (tasks, searchQuery, status, sortBy) => {
    const filtered = tasks.filter((task: Task) => {
      const matchesSearch =
        task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        task.content.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesStatus = status === "all" || task.status === status;

      return matchesSearch && matchesStatus;
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === "alpha_asc") return a.title.localeCompare(b.title);
      
      // Firestore IDs are strings, so use createdAt for sorting
      const timeA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
      const timeB = b.createdAt ? new Date(b.createdAt).getTime() : 0;

      if (sortBy === "date_asc") return timeA - timeB;
      return timeB - timeA;
    });
  }
);

export const selectFilteredNotes = createSelector(
  [selectAllNotes, selectSearchQuery, selectStatusFilter, selectSortBy],
  (notes, searchQuery, status, sortBy) => {
    const filtered = notes.filter((note: Note) => {
      const matchesSearch =
        note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        note.content.toLowerCase().includes(searchQuery.toLowerCase());
        
      const matchesStatus = status === "all" || note.status === status;

      return matchesSearch && matchesStatus;
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === "alpha_asc") return a.title.localeCompare(b.title);
      
      // Firestore IDs are strings, so use createdAt for sorting
      const timeA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
      const timeB = b.createdAt ? new Date(b.createdAt).getTime() : 0;

      if (sortBy === "date_asc") return timeA - timeB;
      return timeB - timeA;
    });
  }
);
