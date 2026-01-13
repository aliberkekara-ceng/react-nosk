import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface SidePanelState {
  isOpen: boolean;
  itemId: string | null;
  itemType: "note" | "task" | "tag" | null;
}

const initialState: SidePanelState = {
  isOpen: false,
  itemId: null,
  itemType: null,
};

export const sidePanelSlice = createSlice({
  name: "sidePanel",
  initialState,
  reducers: {
    openSidePanel: (
      state,
      action: PayloadAction<{ id: string; type: "note" | "task" | "tag" }>
    ) => {
      state.isOpen = true;
      state.itemId = action.payload.id;
      state.itemType = action.payload.type;
    },
    closeSidePanel: (state) => {
      state.isOpen = false;
      state.itemId = null;
      state.itemType = null;
    },
  },
});

export const { openSidePanel, closeSidePanel } = sidePanelSlice.actions;
export default sidePanelSlice.reducer;
