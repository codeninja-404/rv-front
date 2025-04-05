import { apiSlice } from "../apiSlice";

const contactApiSlice = apiSlice.injectEndpoints({
  endpoints: (build) => ({
    getContact: build.query({
      query: () => ({
        url: `contact-information`,
        method: "GET",
      }),
      providesTags: ["CONTACT"],
    }),
  }),
});

export const { useGetContactQuery } = contactApiSlice;
