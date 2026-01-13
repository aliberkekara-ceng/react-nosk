import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface LinkModal {
  type: "task" | "note" | "tag";
  isOpen: boolean;
  sourceId: string | null;
}

export interface LinkModalState {
  modal: LinkModal;
}

const initialState: LinkModalState = {
  modal: {
    type: "task",
    isOpen: false,
    sourceId: null,
  },
};

export const linkModalSlice = createSlice({
  name: "linkModal",
  initialState,
  reducers: {
    openModal: (
      state,
      action: PayloadAction<{ type: "task" | "note" | "tag"; id: string }>
    ) => {
      state.modal.isOpen = true;
      state.modal.sourceId = action.payload.id;
      state.modal.type = action.payload.type;
    },
    closeModal: (state) => {
      state.modal.isOpen = false;
      state.modal.sourceId = null;
      state.modal.type = "task";
    },
  },
});

export const { openModal, closeModal } = linkModalSlice.actions;
export default linkModalSlice.reducer;
