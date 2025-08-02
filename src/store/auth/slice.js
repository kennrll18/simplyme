import { createSlice } from '@reduxjs/toolkit';

export const authSlice = createSlice({
  name: 'auth',
  initialState: {
    cred: {},
    tokens: {},
  },
  reducers: {
    setCred: (state, action) => {
      state.cred = action.payload;
    },
    setTokens: (state, action) => {
      state.tokens = action.payload;
    },
  },
});

// Action creators are generated for each case reducer function
export const { setCred, setTokens } = authSlice.actions;

export default authSlice.reducer;
