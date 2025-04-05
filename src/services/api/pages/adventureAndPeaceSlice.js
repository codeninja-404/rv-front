import { apiSlice } from "../apiSlice";

const adventureAndPeaceSlice = apiSlice.injectEndpoints({
  endpoints: (build) => ({
    getAdventureAndPeace: build.query({
      query: () => ({
        url: `get-adventure-and-peace`,
        method: "GET",
        headers: {
          "x-source": "frontend",
        },
      }),
      providesTags: ["AdventureAndPeace"],
    }),
  }),
});

export const { useGetAdventureAndPeaceQuery } = adventureAndPeaceSlice;
