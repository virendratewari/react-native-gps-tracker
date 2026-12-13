import { createSlice } from "@reduxjs/toolkit";
import { clearSession } from "./authSlice";

const initialState = {
  isRecording: false,
  name: "",
  currentLocation: null,
  locations: [],
};

const locationSlice = createSlice({
  name: "location",
  initialState,
  reducers: {
    changeTrackName: (state, action) => {
      state.name = action.payload;
    },
    startRecording: (state) => {
      state.isRecording = true;
    },
    stopRecording: (state) => {
      state.isRecording = false;
    },
    addLocation: (state, action) => {
      state.currentLocation = action.payload;
      if (state.isRecording) {
        state.locations.push(action.payload);
      }
    },
    resetRecording: (state) => {
      state.isRecording = false;
      state.name = "";
      state.locations = [];
    },
  },
  extraReducers: (builder) => {
    builder.addCase(clearSession.fulfilled, () => initialState);
  },
});

export const {
  changeTrackName,
  startRecording,
  stopRecording,
  addLocation,
  resetRecording,
} = locationSlice.actions;

export const selectIsRecording = (state) => state.location.isRecording;
export const selectTrackName = (state) => state.location.name;
export const selectCurrentLocation = (state) => state.location.currentLocation;
export const selectRecordedLocations = (state) => state.location.locations;

export default locationSlice.reducer;
