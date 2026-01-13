import { 
  collection, 
  addDoc, 
  getDocs, 
  doc, 
  updateDoc, 
  deleteDoc,
  Timestamp 
} from "firebase/firestore";
import { db } from "../firebase/firebase";

// Interface (Redux ile uyumlu)
export interface Note {
  id: string;
  title: string;
  content: string;
  status: "active" | "completed";
  createdAt: string;
}

const COLLECTION_NAME = "notes";

// 📖 Tüm notları getir
export const fetchNotesFromFirestore = async (): Promise<Note[]> => {
  const querySnapshot = await getDocs(collection(db, COLLECTION_NAME));
  return querySnapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
    createdAt: doc.data().createdAt instanceof Timestamp 
      ? doc.data().createdAt.toDate().toISOString() 
      : doc.data().createdAt,
  })) as Note[];
};

// ➕ Yeni not ekle
export const addNoteToFirestore = async (
  note: Omit<Note, "id" | "status" | "createdAt">
): Promise<Note> => {
  const newNote = {
    ...note,
    status: "active",
    createdAt: Timestamp.now(),
  };
  const docRef = await addDoc(collection(db, COLLECTION_NAME), newNote);
  return {
    id: docRef.id,
    ...note,
    status: "active",
    createdAt: new Date().toISOString(),
  };
};

// ✏️ Notu güncelle
export const updateNoteInFirestore = async (
  id: string, 
  data: Partial<Omit<Note, "id">>
): Promise<void> => {
  const noteRef = doc(db, COLLECTION_NAME, id);
  await updateDoc(noteRef, data);
};

// 🗑️ Notu sil
export const deleteNoteFromFirestore = async (id: string): Promise<void> => {
  const noteRef = doc(db, COLLECTION_NAME, id);
  await deleteDoc(noteRef);
};

// 🔄 Not durumunu değiştir (toggle)
export const toggleNoteStatusInFirestore = async (
  id: string, 
  currentStatus: "active" | "completed"
): Promise<void> => {
  const newStatus = currentStatus === "active" ? "completed" : "active";
  await updateNoteInFirestore(id, { status: newStatus });
};
