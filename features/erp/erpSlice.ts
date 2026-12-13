import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import demoData from "../../data/demo.json";

export type DemoRecord = Record<string, any>;
export type DemoRecords = Record<string, any> & {
  customers: DemoRecord[];
  products: DemoRecord[];
  suppliers: DemoRecord[];
  employees: DemoRecord[];
};
export type DemoUser = (DemoRecord & { name: string; role: string }) | null;

interface ErpState {
  records: DemoRecords;
  user: DemoUser;
  hydrated: boolean;
}

const initialState: ErpState = {
  records: demoData as DemoRecords,
  user: null,
  hydrated: false,
};

const erpSlice = createSlice({
  name: "erp",
  initialState,
  reducers: {
    replaceRecords(state, action: PayloadAction<DemoRecords>) {
      state.records = action.payload;
    },
    setCurrentUser(state, action: PayloadAction<DemoUser>) {
      state.user = action.payload;
    },
    setHydrated(state, action: PayloadAction<boolean>) {
      state.hydrated = action.payload;
    },
  },
});

export const { replaceRecords, setCurrentUser, setHydrated } = erpSlice.actions;
export default erpSlice.reducer;
