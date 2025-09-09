import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import {
  getUserOptions,
  getPlans,
  getMembers,
  createMember,
  updateMember,
  deleteMember,
  Member,
  Plan,
  UserOption,
} from "@/services/membership";

export const fetchMembers = createAsyncThunk("membership/fetchMembers", async () => {
  const res = await getMembers();
  return res.data;
});

export const addMember = createAsyncThunk("membership/addMember", async (member: Omit<Member, "id">) => {
  const res = await createMember(member);
  return res.data;
});

export const editMember = createAsyncThunk("membership/editMember", async (member: Member) => {
  const res = await updateMember(member.id, member);
  return res.data;
});

export const removeMember = createAsyncThunk("membership/removeMember", async (id: number) => {
  await deleteMember(id);
  return id;
});

export const fetchPlans = createAsyncThunk("membership/fetchPlans", async () => {
  const res = await getPlans();
  return res.data;
});

export const fetchUserOptions = createAsyncThunk("membership/fetchUserOptions", async () => {
  const res = await getUserOptions();
  return res.data;
});

interface MembershipState {
  members: Member[];
  plans: Plan[];
  userOptions: UserOption[];
  loading: boolean;
  error: string | null;
}

const initialState: MembershipState = {
  members: [],
  plans: [],
  userOptions: [],
  loading: false,
  error: null,
};

const membershipSlice = createSlice({
  name: "membership",
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(fetchMembers.pending, state => { state.loading = true; })
      .addCase(fetchMembers.fulfilled, (state, action: PayloadAction<Member[]>) => {
        state.members = action.payload; state.loading = false;
      })
      .addCase(fetchMembers.rejected, state => { state.loading = false; })
      .addCase(addMember.fulfilled, (state, action: PayloadAction<Member>) => { state.members.push(action.payload); })
      .addCase(editMember.fulfilled, (state, action: PayloadAction<Member>) => {
        state.members = state.members.map(m => m.id === action.payload.id ? action.payload : m);
      })
      .addCase(removeMember.fulfilled, (state, action: PayloadAction<number>) => {
        state.members = state.members.filter(m => m.id !== action.payload);
      })
      .addCase(fetchPlans.fulfilled, (state, action: PayloadAction<Plan[]>) => { state.plans = action.payload; })
      .addCase(fetchUserOptions.fulfilled, (state, action: PayloadAction<UserOption[]>) => { state.userOptions = action.payload; });
  },
});

export default membershipSlice.reducer;
