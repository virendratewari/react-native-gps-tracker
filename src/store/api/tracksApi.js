import { baseApi } from "./baseApi";

export const tracksApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getTracks: builder.query({
      query: () => "/tracks",
      transformResponse: (response) =>
        Array.isArray(response) ? response : response?.tracks ?? [],
      providesTags: (result = []) => [
        { type: "Track", id: "LIST" },
        ...result.map((track) => ({
          type: "Track",
          id: track._id || track.id,
        })),
      ],
    }),

    getTrackById: builder.query({
      query: (id) => `/tracks/${id}`,
      transformResponse: (response) => response?.track ?? response,
      providesTags: (_result, _error, id) => [{ type: "Track", id }],
    }),

    createTrack: builder.mutation({
      query: ({ name, locations = [] }) => ({
        url: "/tracks",
        method: "POST",
        body: { name, locations },
      }),
      transformResponse: (response) => response?.track ?? response,
      invalidatesTags: [{ type: "Track", id: "LIST" }],
    }),

    updateTrack: builder.mutation({
      query: ({ id, name }) => ({
        url: `/tracks/${id}`,
        method: "PATCH",
        body: { name },
      }),
      transformResponse: (response) => response?.track ?? response,
      invalidatesTags: (_result, _error, { id }) => [
        { type: "Track", id },
        { type: "Track", id: "LIST" },
      ],
    }),

    deleteTrack: builder.mutation({
      query: (id) => ({
        url: `/tracks/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: (_result, _error, id) => [
        { type: "Track", id },
        { type: "Track", id: "LIST" },
      ],
    }),
  }),
});

export const {
  useGetTracksQuery,
  useGetTrackByIdQuery,
  useCreateTrackMutation,
  useUpdateTrackMutation,
  useDeleteTrackMutation,
} = tracksApi;
