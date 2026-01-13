import { useEffect } from "react";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../redux/store";
import { fetchNotes } from "../redux/noteSlice";
import { fetchTasks } from "../redux/taskSlice";
import { fetchTags } from "../redux/tagSlice";

/**
 * Custom hook that fetches all data from Firestore on mount
 * Should be called once in the root component (App.tsx or Layout.tsx)
 */
export const useFirestoreInit = () => {
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    // Uygulama açıldığında Firestore'dan tüm verileri çek
    dispatch(fetchNotes());
    dispatch(fetchTasks());
    dispatch(fetchTags());
  }, [dispatch]);
};
