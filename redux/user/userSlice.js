import {createSlice} from '@reduxjs/toolkit';

export const counterSlice = createSlice({
  name: 'user',
  initialState: {
    value: {},
  },
  reducers: {
    updateUser: (state, action) => {
      state.value = action.payload;
    },
  },
});

export const {updateUser} = counterSlice.actions;

export default counterSlice.reducer;
