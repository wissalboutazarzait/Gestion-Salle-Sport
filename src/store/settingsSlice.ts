import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { getBusinessHours, updateBusinessHour, OpeningHourDTO } from "@/services/settings";

export const fetchBusinessHours = createAsyncThunk("settings/fetchHours", async () => {
  const hours = await getBusinessHours();
  return hours;
});

export const saveBusinessHour = createAsyncThunk(
  "settings/saveHour",
  async ({ day, data }: { day: number; data: OpeningHourDTO }) => {
    await updateBusinessHour(day, data);
    return { day, data };
  }
);

interface SettingsState {
  openingHours: Record<number, OpeningHourDTO>;
  loading: boolean;
  error: string | null;
}

const initialState: SettingsState = {
  openingHours: {},
  loading: false,
  error: null,
};

const settingsSlice = createSlice({
  name: "settings",
  initialState,
  reducers: {
    updateLocalHour(state, action: PayloadAction<{ day: number; field: keyof OpeningHourDTO; value: string | boolean }>) {
      const { day, field, value } = action.payload;
      state.openingHours[day] = { ...state.openingHours[day], [field]: value };
    },
  },
  extraReducers: builder => {
    builder
      .addCase(fetchBusinessHours.pending, state => { state.loading = true; })
      .addCase(fetchBusinessHours.fulfilled, (state, action: PayloadAction<OpeningHourDTO[]>) => {
        const mapped: Record<number, OpeningHourDTO> = {};
        action.payload.forEach(h => { mapped[h.day] = h; });
        state.openingHours = mapped;
        state.loading = false;
      })
      .addCase(fetchBusinessHours.rejected, state => { state.loading = false; })
      .addCase(saveBusinessHour.fulfilled, (state, action: PayloadAction<{ day: number; data: OpeningHourDTO }>) => {
        state.openingHours[action.payload.day] = action.payload.data;
      });
  }
});

export const { updateLocalHour } = settingsSlice.actions;
export default settingsSlice.reducer;
