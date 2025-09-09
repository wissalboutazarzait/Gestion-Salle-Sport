import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface AuthState {
  token: string | null;
  email: string | null;
  loggedIn: boolean;
}

const initialState: AuthState = {
  token: null,
  email: null,
  loggedIn: false,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    loginSuccess: (  
      state,
      action: PayloadAction<{ token: string; email: string}>
    ) => {
      state.token = action.payload.token;
      state.email = action.payload.email;
      state.loggedIn = true;
    },
    logout: (state) => {    
      state.token = null;    
      state.email = null;
      state.loggedIn = false;
      
    },
  },
});

export const { loginSuccess, logout } = authSlice.actions
export default authSlice.reducer;
