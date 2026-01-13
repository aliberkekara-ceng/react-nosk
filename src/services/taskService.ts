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
export interface Task {
  id: string;
  title: string;
  content: string;
  noteId: string | null;
  status: "active" | "completed";
  createdAt: string;
}

const COLLECTION_NAME = "tasks";

// 📖 Tüm görevleri getir
export const fetchTasksFromFirestore = async (): Promise<Task[]> => {
  const querySnapshot = await getDocs(collection(db, COLLECTION_NAME));
  return querySnapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
    createdAt: doc.data().createdAt instanceof Timestamp 
      ? doc.data().createdAt.toDate().toISOString() 
      : doc.data().createdAt,
  })) as Task[];
};

// ➕ Yeni görev ekle
export const addTaskToFirestore = async (
  task: Omit<Task, "id" | "noteId" | "status" | "createdAt">
): Promise<Task> => {
  const newTask = {
    ...task,
    noteId: null,
    status: "active",
    createdAt: Timestamp.now(),
  };
  const docRef = await addDoc(collection(db, COLLECTION_NAME), newTask);
  return {
    id: docRef.id,
    ...task,
    noteId: null,
    status: "active",
    createdAt: new Date().toISOString(),
  };
};

// ✏️ Görevi güncelle
export const updateTaskInFirestore = async (
  id: string, 
  data: Partial<Omit<Task, "id">>
): Promise<void> => {
  const taskRef = doc(db, COLLECTION_NAME, id);
  await updateDoc(taskRef, data);
};

// 🗑️ Görevi sil
export const deleteTaskFromFirestore = async (id: string): Promise<void> => {
  const taskRef = doc(db, COLLECTION_NAME, id);
  await deleteDoc(taskRef);
};

// 🔄 Görev durumunu değiştir (toggle)
export const toggleTaskStatusInFirestore = async (
  id: string, 
  currentStatus: "active" | "completed"
): Promise<void> => {
  const newStatus = currentStatus === "active" ? "completed" : "active";
  await updateTaskInFirestore(id, { status: newStatus });
};

// 🔗 Göreve not bağla
export const linkNoteToTaskInFirestore = async (
  taskId: string, 
  noteId: string
): Promise<void> => {
  await updateTaskInFirestore(taskId, { noteId });
};
