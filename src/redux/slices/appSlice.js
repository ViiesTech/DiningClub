import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  selectedCategory: 'Sit-Down',
};

const appSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {
    setCategory: (state, action) => {
      state.selectedCategory = action.payload;
    },
  },
});

export const { setCategory } = appSlice.actions;
export default appSlice.reducer;
