import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice";
import locationReducer from "./locationSlice";
import { baseApi } from "./api/baseApi";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    location: locationReducer,
    [baseApi.reducerPath]: baseApi.reducer,
  },
  // Adding baseApi.middleware enables RTK Query caching, invalidation, and request lifecycles.
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(baseApi.middleware),
});
