import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import matchService from "../services/MatchService";
import { setMessage } from "./sliceMessage";

export const startMatch = createAsyncThunk(
  "match/start",
  async ({ username }, thunkAPI) => {
    try {
      const response = await matchService.generateMatch(username);
      thunkAPI.dispatch(setMessage("Partida iniciada"));
      return response;
    } catch (error) {
      const message =
        (error.response &&
          error.response.data &&
          error.response.data.message) ||
        error.message ||
        error.toString();
      thunkAPI.dispatch(setMessage(message));
      return thunkAPI.rejectWithValue(message);
    }
  },
  {
    condition: (_, { getState }) => {
      const { status } = getState().match;
      return status !== "loading";
    },
  }
);


export const saveScore = createAsyncThunk(
  "match/save",
  async ({ matchId, score }, thunkAPI) => {
    try {
      const response = await matchService.saveMatchScore(matchId, score);
      thunkAPI.dispatch(setMessage("Partida salva"));
      return response;
    } catch (error) {
      const message =
        (error.response &&
          error.response.data &&
          error.response.data.message) ||
        error.message ||
        error.toString();
      thunkAPI.dispatch(setMessage(message));
      return thunkAPI.rejectWithValue(message);
    }
  }
);

const initialState = {
  id: null,
  keywords: [],
  username: "",
  score: null,
  status: "idle",
  error: null,
};

const matchSlice = createSlice({
  name: "match",
  initialState,
  reducers: {
    clearMatch: () => {
      return initialState;
    },
    addScore: (state, action) => {
      const score = action.payload;
      state.score = score;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(startMatch.pending, (state) => {
        state.id = null;
        state.keywords = [];
        state.username = "";
        state.score = null;
        state.status = "loading";
        state.error = null;
      })
      .addCase(startMatch.fulfilled, (state, action) => {
        state.id = action.payload.id;
        state.keywords = action.payload.keywords;
        state.username = action.payload.username;
        state.score = action.payload.score;
        state.status = "succeeded";
        state.error = null;
      })
      .addCase(startMatch.rejected, (state, action) => {
        state.id = null;
        state.keywords = [];
        state.username = "";
        state.score = null;
        state.status = "failed";
        state.error = action.payload || "Nao foi possivel iniciar a partida.";
      })
      .addCase(saveScore.fulfilled, (state, action) => {
        if (state.id === action.meta.arg.matchId) {
          state.score = action.meta.arg.score;
        }
      })
      .addCase(saveScore.rejected, (state, action) => {
        if (state.id === action.meta.arg.matchId) {
          state.error = action.payload || state.error;
        }
      });
  },
});

const { reducer, actions } = matchSlice;
export const { clearMatch, addScore } = actions;
export default reducer;
