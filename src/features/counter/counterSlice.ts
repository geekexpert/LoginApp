import { createSlice, PayloadAction } from '@reduxjs/toolkit';

type SliceState = {
  value: number;
};

const initialState: SliceState = {
  value: 0,
};

const mySlice = createSlice({
  name: 'mySlice',
  initialState,
  reducers: {
    setValue: (state, action: PayloadAction<number>) => {
      state.value = action.payload;
    },
  },
});

export const { setValue } = mySlice.actions;
export default mySlice.reducer;