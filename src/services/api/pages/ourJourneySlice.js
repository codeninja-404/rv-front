import { apiSlice } from "../apiSlice";

const ourJourneySlice = apiSlice.injectEndpoints({
  endpoints: (build) => ({
    getOurJourney: build.query({
      query: () => ({
        url: `our-journey`,
        method: "GET",
      }),
      transformResponse: (response) => response.payload[0],
      providesTags: ["OurJourney"],
    }),

    getOurJourneyItems: build.query({
      query: () => ({
        url: `our-journey-item`,
        method: "GET",
        headers: {
          "x-source": "frontend",
        },
      }),
      providesTags: ["OurJourneyItems"],
    }),
  }),
});

export const { useGetOurJourneyQuery, useGetOurJourneyItemsQuery } =
  ourJourneySlice;
