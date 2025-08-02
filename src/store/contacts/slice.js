import { baseApi } from '../api/slice.js';

const contactsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    fetchContacts: builder.query({
      query: () => ({
        url: 'contacts',
        params: {
          sort: 'qrLink',
        },
      }),
      providesTags: ['Contacts'],
    }),
    addContact: builder.mutation({
      query: (body) => ({
        url: `contacts/${body.qrLink}`,
        method: 'POST',
        body,
      }),
      // providesTags: ['Contacts'],
      invalidatesTags: ['Contacts', 'Search'],
    }),
    removeContact: builder.mutation({
      query: (body) => ({
        url: `contacts/${body.qrLink}`,
        method: 'DELETE',
      }),
      // providesTags: ['Contacts'],
      invalidatesTags: ['Contacts', 'Search'],
    }),
    searchContact: builder.query({
      query: (body) => ({
        url: `contacts/search`,
        method: 'POST',
        body,
      }),
      providesTags: ['Search'],
    }),
  }),
  overrideExisting: false,
});

export const { useFetchContactsQuery, useAddContactMutation, useSearchContactQuery, useRemoveContactMutation } =
  contactsApi;
