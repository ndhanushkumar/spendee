import {createSlice} from '@reduxjs/toolkit';

export const transactionSlice = createSlice({
  name: 'transaction',
  initialState: {
    value: [],
  },
  reducers: {
    updateTransaction: (state, action) => {
      state.value = action.payload;
    },
  },
});

// Action creators are generated for each case reducer function
export const {updateTransaction} = transactionSlice.actions;

export default transactionSlice.reducer;
