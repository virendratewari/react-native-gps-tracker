import { baseApi } from "./baseApi";
import { persistSession, setUser } from "../authSlice";

const handleAuthSuccess = async (fallbackUser, { dispatch, queryFulfilled }) => {
  try {
    const { data } = await queryFulfilled;
    if (data?.token) {
      await dispatch(
        persistSession({
          token: data.token,
          user: data.user ?? fallbackUser,
        })
      );
    }
  } catch {
    // Mutation error is exposed via the generated RTK Query hook.
  }
};

export const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    register: builder.mutation({
      query: ({ name, email, password }) => ({
        url: "/user/register",
        method: "POST",
        body: { name, email, password },
      }),
      onQueryStarted: (arg, api) =>
        handleAuthSuccess({ name: arg.name, email: arg.email }, api),
    }),

    login: builder.mutation({
      query: ({ email, password }) => ({
        url: "/user/login",
        method: "POST",
        body: { email, password },
      }),
      onQueryStarted: (arg, api) =>
        handleAuthSuccess({ email: arg.email }, api),
    }),

    getProfile: builder.query({
      query: () => "/user/profile",
      providesTags: ["Profile"],
      transformResponse: (response) => response?.user ?? response,
      async onQueryStarted(_arg, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          if (data) {
            dispatch(setUser(data));
          }
        } catch {
          // Query error is exposed via the useGetProfileQuery() hook.
        }
      },
    }),
  }),
});

export const {
  useRegisterMutation,
  useLoginMutation,
  useGetProfileQuery,
} = authApi;
