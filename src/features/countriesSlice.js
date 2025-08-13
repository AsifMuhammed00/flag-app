import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchCountries = createAsyncThunk(
  "countries/fetchCountries",
  async (region) => {
    let url = "https://restcountries.com/v2/all?fields=name,region,flag";

    if (region && region !== "All") {
      url = `https://restcountries.com/v2/region/${region}?fields=name,region,flag`;
    }
    const response = await axios.get(url);
    return response.data;
  }
);

const countriesSlice = createSlice({
  name: "countries",
  initialState: {
    all: [],
    list: [],
    page: 1,
    perPage: 10,
    status: "idle",
    error: null,
    selectedRegion: "All",
  },
  reducers: {
    setSelectedRegion: (state, action) => {
      state.selectedRegion = action.payload;
      state.page = 1; 
    },
    loadMore: (state) => {
      state.page += 1;
      const start = 0;
      const end = state.page * state.perPage;
      state.list = state.all.slice(start, end);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCountries.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchCountries.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.all = action.payload;
         state.page = 1;
        state.list = state.all.slice(0, state.perPage);
      })
      .addCase(fetchCountries.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      });
  },
});
export const { setSelectedRegion,loadMore } = countriesSlice.actions;
export default countriesSlice.reducer;
