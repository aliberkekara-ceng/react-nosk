import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "../redux/store";
import { 
  addNoteAsync, 
  deleteNoteAsync, 
  updateNoteAsync, 
  toggleNoteStatusAsync,
  type Note 
} from "../redux/noteSlice";
import { selectFilteredNotes } from "../redux/selectors";

export const useNotes = () => {
  const dispatch = useDispatch<AppDispatch>();
  const filteredNotes = useSelector(selectFilteredNotes);
  const allNotes = useSelector((state: RootState) => state.note.notes);
  const loading = useSelector((state: RootState) => state.note.loading);
  const error = useSelector((state: RootState) => state.note.error);

  const handleAddNote = (note: Omit<Note, "id" | "status" | "createdAt">) => {
    dispatch(addNoteAsync(note));
  };

  const handleDeleteNote = (id: string) => {
    dispatch(deleteNoteAsync(id));
  };

  const handleUpdateNote = (note: Note) => {
    dispatch(updateNoteAsync(note));
  };

  const handleToggleStatus = (id: string, currentStatus: "active" | "completed") => {
    dispatch(toggleNoteStatusAsync({ id, currentStatus }));
  };

  return {
    notes: filteredNotes,
    allNotes,
    loading,
    error,
    addNote: handleAddNote,
    deleteNote: handleDeleteNote,
    updateNote: handleUpdateNote,
    toggleNoteStatus: handleToggleStatus,
  };
};
