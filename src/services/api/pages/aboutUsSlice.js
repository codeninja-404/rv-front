import { apiSlice } from "../apiSlice";

const aboutUsSlice = apiSlice.injectEndpoints({
  endpoints: (build) => ({
    // Get About Us data
    getAboutUs: build.query({
      query: () => ({
        url: `about-us`,
        method: "GET",
      }),
      transformResponse: (response) => response?.payload[0],
      providesTags: ["ABOUT_US"],
    }),
  }),
});

export const { useGetAboutUsQuery, useUpdateAboutUsMutation } = aboutUsSlice;
