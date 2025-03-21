import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { Form } from '../types';

export const formApi = createApi({
  reducerPath: 'formApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://jsonplaceholder.typicode.com/users' }),
  endpoints: (builder) => ({
    getForms: builder.query<Form[], void>({
      query: () => 'forms',
    }),
    createForm: builder.mutation<Form, Partial<Form>>({
      query: (form) => ({
        url: 'forms',
        method: 'POST',
        body: form,
      }),
    }),
  }),
});

export const { useGetFormsQuery, useCreateFormMutation } = formApi;
