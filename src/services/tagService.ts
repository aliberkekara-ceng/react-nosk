import { 
  collection, 
  addDoc, 
  getDocs, 
  doc, 
  updateDoc, 
  deleteDoc 
} from "firebase/firestore";
import { db } from "../firebase/firebase";

// Interface (Redux ile uyumlu)
export interface Tag {
  id: string;
  name: string;
  taskIds: string[];
  noteIds: string[];
}

const COLLECTION_NAME = "tags";

// 📖 Tüm etiketleri getir
export const fetchTagsFromFirestore = async (): Promise<Tag[]> => {
  const querySnapshot = await getDocs(collection(db, COLLECTION_NAME));
  return querySnapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  })) as Tag[];
};

// ➕ Yeni etiket ekle
export const addTagToFirestore = async (
  tag: Omit<Tag, "id" | "taskIds" | "noteIds">
): Promise<Tag> => {
  const newTag = {
    ...tag,
    taskIds: [],
    noteIds: [],
  };
  const docRef = await addDoc(collection(db, COLLECTION_NAME), newTag);
  return {
    id: docRef.id,
    ...newTag,
  };
};

// 🗑️ Etiketi sil
export const deleteTagFromFirestore = async (id: string): Promise<void> => {
  const tagRef = doc(db, COLLECTION_NAME, id);
  await deleteDoc(tagRef);
};

// 🔗 Etikete görev bağla/çöz (toggle)
export const toggleTagTaskInFirestore = async (
  tagId: string, 
  taskId: string,
  currentTaskIds: string[]
): Promise<string[]> => {
  const tagRef = doc(db, COLLECTION_NAME, tagId);
  const newTaskIds = currentTaskIds.includes(taskId)
    ? currentTaskIds.filter((id) => id !== taskId)
    : [...currentTaskIds, taskId];
  await updateDoc(tagRef, { taskIds: newTaskIds });
  return newTaskIds;
};

// 🔗 Etikete not bağla/çöz (toggle)
export const toggleTagNoteInFirestore = async (
  tagId: string, 
  noteId: string,
  currentNoteIds: string[]
): Promise<string[]> => {
  const tagRef = doc(db, COLLECTION_NAME, tagId);
  const newNoteIds = currentNoteIds.includes(noteId)
    ? currentNoteIds.filter((id) => id !== noteId)
    : [...currentNoteIds, noteId];
  await updateDoc(tagRef, { noteIds: newNoteIds });
  return newNoteIds;
};
