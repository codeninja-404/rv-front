import { apiSlice } from "../apiSlice";

const rvCampsitesSlice = apiSlice.injectEndpoints({
  endpoints: (build) => ({
    getRvCampsites: build.query({
      query: () => ({
        url: `get-rv-campsites`,
        method: "GET",
        headers: {
          "x-source": "frontend",
        },
      }),
      providesTags: ["RvCampsites"],
    }),
  }),
});

export const { useGetRvCampsitesQuery } = rvCampsitesSlice;
