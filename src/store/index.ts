import { configureStore } from "@reduxjs/toolkit";//configureStore:fonction fournie par Redux Toolkit qui simplifie la création du store Redux.
import authReducer from "./authSlice";
import usersReducer from "./userSlice";
import membershipReducer from "./membershipSlice";
import settingsReducer from "./settingsSlice";

export const store = configureStore({  
  reducer: {   
    auth: authReducer,
    users: usersReducer,      
    membership: membershipReducer,
    settings: settingsReducer,
  },
});
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch; 
