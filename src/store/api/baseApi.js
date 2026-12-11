import { Platform } from "react-native";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { clearSession, selectAuthToken } from "../authSlice";

/**
 * Resolves the Node.js API base URL:
 * - EXPO_PUBLIC_API_URL overrides for physical devices on your Wi-Fi (e.g. http://192.168.1.5:3000)
 * - Android Emulator reaches host machine's localhost via 10.0.2.2
 * - iOS Simulator and Web use localhost directly
 */
export const API_BASE_URL =
  process.env.EXPO_PUBLIC_API_URL ||
  Platform.select({
    android: "http://10.0.2.2:3000",
    default: "http://localhost:3000",
  });

const rawBaseQuery = fetchBaseQuery({
  baseUrl: API_BASE_URL,
  prepareHeaders: (headers, { getState }) => {
    const token = selectAuthToken(getState());
    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }
    headers.set("Accept", "application/json");
    return headers;
  },
});

/**
 * Wraps fetchBaseQuery to automatically clear an expired/invalid JWT token
 * if a protected endpoint responds with 401 Unauthorized.
 */
const baseQueryWithAuthCheck = async (args, api, extraOptions) => {
  const result = await rawBaseQuery(args, api, extraOptions);

  if (result?.error?.status === 401) {
    const hasToken = Boolean(selectAuthToken(api.getState()));
    if (hasToken) {
      await api.dispatch(clearSession());
      api.dispatch(baseApi.util.resetApiState());
    }
  }

  return result;
};

/**
 * Shared RTK Query API slice.
 * Feature modules (authApi, tracksApi) inject their endpoints here via injectEndpoints().
 */
export const baseApi = createApi({
  reducerPath: "api",
  baseQuery: baseQueryWithAuthCheck,
  tagTypes: ["Track", "Profile"],
  endpoints: () => ({}),
});
