import { configureStore } from "@reduxjs/toolkit";
import noteReducer from "./noteSlice";
import taskReducer from "./taskSlice";
import linkModalReducer from "./linkModalSlice";
import tagReducer from "./tagSlice";
import filterReducer from "./filterSlice";
import sidePanelReducer from "./sidePanelSlice";

export const store = configureStore({
  reducer: {
    note: noteReducer,
    task: taskReducer,
    linkModal: linkModalReducer,
    tag: tagReducer,
    filter: filterReducer,
    sidePanel: sidePanelReducer,
  },
});

// ⚠️ localStorage subscription kaldırıldı - Artık Firestore kullanılıyor

export type RootState = ReturnType<typeof store.getState>;

export type AppDispatch = typeof store.dispatch;
