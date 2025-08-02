import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { baseApi } from '../api/slice.js';
import { fetchQR, isQRValid } from './api.js';

export const fetchQRByID = createAsyncThunk('qr/fetchQRByID', async (id, thunkAPI) => {
  const response = await fetchQR(id);
  const { status } = response;
  const body = await response.json();
  if (status === 200) {
    return thunkAPI.fulfillWithValue(body);
  }
  return thunkAPI.rejectWithValue(body);
});

export const checkQRValid = createAsyncThunk('qr/checkQRValid', async (id, thunkAPI) => {
  const response = await isQRValid(id);
  const { status } = response;
  const body = await response.json();
  if (status === 200) {
    return thunkAPI.fulfillWithValue(body.valid);
  }
  return thunkAPI.rejectWithValue(false);
});

const initForm = {
  avatar: '',
  photo: '',
  id: '',
  cardColor: 'red',
  isPublic: true,
  type: 'personal',
  displayName: '',
  description: '',
  subtext1: '',
  subtext2: '',
  email: {},
  phone: {},
  website: {},
  featuredLinks: [],
  socialMediaLinks: [
    { name: 'LinkedIn', link: '', visible: false, prefix: 'https://www.linkedin.com/in/' },
    { name: 'GitHub', link: '', visible: false, prefix: 'https://github.com/' },
    { name: 'Pinterest', link: '', visible: false, prefix: 'https://www.pinterest.com/' },
    { name: 'X', link: '', visible: false, prefix: 'https://twitter.com/' },
    { name: 'Youtube', link: '', visible: false, prefix: 'https://www.youtube.com/@' },
    { name: 'Instagram', link: '', visible: false, prefix: 'https://www.instagram.com/' },
    {
      name: 'TikTok',
      link: '',
      visible: false,
      prefix: 'https://www.tiktok.com/@',
    },
  ],
};
const initialStateQR = {
  id: '',
  name: '',
  photo: '',
  user: {
    name: '',
    description: '',
    resume: {
      link: '',
      visible: false,
    },
    website: {
      email: '',
      visible: false,
    },
    phone: {
      number: '',
      visible: false,
      internationalCode: '1',
    },
    email: {
      email: '',
      visible: false,
    },
    links: [],
    socialMediaLinks: [],
  },
  createdOn: '',
  updatedOn: '',
};
export const qrSlice = createSlice({
  name: 'qr',
  initialState: {
    isEdit: false,
    qr: initialStateQR,
    qrLoading: false,
    qrLoaded: false,
    fromPage: '',
    form: {
      email: {},
      phone: {},
      website: {},
      photo: '',
    },
    isQRByIDValid: true,
    isQRByIDValidLoading: false,
  },
  reducers: {
    setForm: (state, action) => {
      state.form = {
        ...state.form,
        ...action.payload,
      };
    },
    resetForm: (state) => {
      state.form = initForm;
    },
    setIsEdit: (state, action) => {
      state.isEdit = action.payload;
    },
    setId: (state, action) => {
      // Redux Toolkit allows us to write "mutating" logic in reducers. It
      // doesn't actually mutate the state because it uses the Immer library,
      // which detects changes to a "draft state" and produces a brand new
      // immutable state based off those changes.
      // Also, no return statement is required from these functions.
      state.id = action.payload;
    },
    setFromPage: (state, action) => {
      state.fromPage = action.payload;
    },
  },
  extraReducers: (builder) => {
    // Add reducers for additional action types here, and handle loading state as needed
    builder.addCase(fetchQRByID.fulfilled, (state, action) => {
      state.qr = action.payload;
      state.qrLoading = false;
      state.qrLoaded = true;
    });
    builder.addCase(fetchQRByID.pending, (state) => {
      state.qrLoading = true;
      state.qrLoaded = false;
    });
    builder.addCase(fetchQRByID.rejected, (state) => {
      state.qr = initialStateQR;
      state.qrLoading = true;
      state.qrLoaded = true;
    });
    builder.addCase(checkQRValid.fulfilled, (state, action) => {
      state.isQRByIDValid = action.payload;
      state.isQRByIDValidLoading = false;
    });
    builder.addCase(checkQRValid.pending, (state) => {
      state.isQRByIDValidLoading = true;
    });
    builder.addCase(checkQRValid.rejected, (state) => {
      state.isQRByIDValidLoading = false;
    });
  },
});

function isValidURL(str) {
  const pattern = new RegExp(
    '^(https?:\\/\\/)?' + // protocol
      '((([a-z\\d]([a-z\\d-]*[a-z\\d])*)\\.)+[a-z]{2,}|' + // domain name
      '((\\d{1,3}\\.){3}\\d{1,3}))' + // OR ip (v4) address
      '(\\:\\d+)?(\\/[-a-z\\d%_.~+]*)*' + // port and path
      '(\\?[;&a-z\\d%_.~+=-]*)?' + // query string
      '(\\#[-a-z\\d_]*)?$',
    'i'
  ); // fragment locator
  return !!pattern.test(str);
  // str.includes('assets.worldmeetname.com');
}

const qrApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getQR: builder.query({
      query: (id) => ({
        url: `/o/qr/${id}`,
        method: 'GET',
      }),
      providesTags: ['QR'],
    }),
    deleteQR: builder.mutation({
      query: (id) => ({
        url: `/qr/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['QR', 'users'],
    }),
    createQR: builder.mutation({
      query: (body) => {
        delete body.hasPhoto;

        if (body.photo && !isValidURL(body.photo)) {
          delete body.photo;
          delete body.avatar;
          body.hasPhoto = true;
        } else {
          body.hasPhoto = false;
        }
        return {
          url: '/qr',
          method: 'POST',
          body,
        };
      },
      invalidatesTags: ['QR', 'users'],
    }),
    updateQR: builder.mutation({
      query: (body) => {
        delete body.hasPhoto;

        if (body.photo && !isValidURL(body.photo)) {
          delete body.photo;
          delete body.avatar;
          body.hasPhoto = true;
        } else {
          body.hasPhoto = false;
        }
        return {
          url: `/qr/${body.id}`,
          method: 'PUT',
          body,
        };
      },
      invalidatesTags: ['QR'],
    }),
  }),
  overrideExisting: false,
});

// Action creators are generated for each case reducer function
export const { setId, setForm, setIsEdit, setFromPage, resetForm } = qrSlice.actions;
export const { useCreateQRMutation, useLazyGetQRQuery, useGetQRQuery, useUpdateQRMutation, useDeleteQRMutation } =
  qrApi;
export default qrSlice.reducer;
