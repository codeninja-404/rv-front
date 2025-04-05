import { apiSlice } from "../apiSlice";

const localAttractionsSlice = apiSlice.injectEndpoints({
  endpoints: (build) => ({
    getLocalAttractions: build.query({
      query: () => ({
        url: `get-local-attractions`,
        method: "GET",
        headers: {
          "x-source": "frontend",
        },
      }),
      providesTags: ["LocalAttraction"],
    }),
  }),
});

export const { useGetLocalAttractionsQuery } = localAttractionsSlice;
