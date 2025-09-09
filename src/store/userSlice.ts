import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { getUsers, createUser, updateUser, deleteUser, User } from "@/services/users";

export const fetchUsers = createAsyncThunk("users/fetch", async () => {
  const response = await getUsers();
  return response.data;
});

export const addUser = createAsyncThunk("users/add", async (user: Omit<User, "id">) => {
  const response = await createUser(user);
  return response.data;
});

export const editUser = createAsyncThunk("users/edit", async (user: User) => {
  const response = await updateUser(user.id, user);
  return response.data;
});

export const removeUser = createAsyncThunk("users/remove", async (id: number) => {
  await deleteUser(id);
  return id;
});

interface UsersState {
  list: User[];
  loading: boolean;
  error: string | null;
}

const initialState: UsersState = {
  list: [],
  loading: false,
  error: null,
};

const usersSlice = createSlice({
  name: "users",
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(fetchUsers.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action: PayloadAction<User[]>) => {
        state.list = action.payload;
        state.loading = false;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Erreur lors du chargement";
      })
      .addCase(addUser.fulfilled, (state, action: PayloadAction<User>) => {
        state.list.push(action.payload);
      })
      .addCase(editUser.fulfilled, (state, action: PayloadAction<User>) => {
        state.list = state.list.map(u => (u.id === action.payload.id ? action.payload : u));
      })
      .addCase(removeUser.fulfilled, (state, action: PayloadAction<number>) => {
        state.list = state.list.filter(u => u.id !== action.payload);
      });
  },
});

export default usersSlice.reducer;
