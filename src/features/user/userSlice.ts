/* eslint-disable @typescript-eslint/no-explicit-any */
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface UserState { id?: string; name?: string; email?: string; }
const initialState: UserState = {};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<UserState>) => Object.assign(state, action.payload),
    clearUser: (state) => {
      Object.keys(state).forEach(k => delete (state as any)[k]);
    },
  },
});

export const { setUser, clearUser } = userSlice.actions;
export default userSlice.reducer;
