import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  status: false,
  userData: null, // Fix: should be userData, not UserData for consistency
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login: (state, action) => {
      state.status = true;
      state.userData = action.payload.userData;
    },
    logout: (state) => {
      state.status = false;
      state.userData = null;
    },
  },
});

// export actions
export const { login, logout } = authSlice.actions;

// export reducer
export default authSlice.reducer;
