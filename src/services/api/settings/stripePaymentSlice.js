import { apiSlice } from "../apiSlice";

const stripePaymentSlice = apiSlice.injectEndpoints({
  endpoints: (build) => ({
    getStripeConfig: build.query({
      query: () => ({
        url: `stripe-config`,
        method: "GET",
      }),
      providesTags: ["STRIPECONFIG"],
    }),
  }),
});

export const { useGetStripeConfigQuery } = stripePaymentSlice;
