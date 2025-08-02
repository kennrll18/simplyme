import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { CognitoUser, CognitoRefreshToken, AuthenticationDetails } from 'amazon-cognito-identity-js';
import { fetchUser, createUserApi } from './api.js';
import { fetchAuthQR, fetchQR } from '../qr/api.js';
import { setTokens } from '../auth/slice.js';
import { userPool } from '../../config/settings.js';
import { getUserDetails } from '../../utils/index.js';

export const signInUser = createAsyncThunk(
  'user/signInUser',
  async ({ email, password }, thunkAPI) =>
    new Promise((resolve, reject) => {
      const user = new CognitoUser({ Username: email, Pool: userPool });
      const authDetails = new AuthenticationDetails({ Username: email, Password: password });
      user.authenticateUser(authDetails, {
        onSuccess: (session) => {
          // Extract Tokens from Session
          const accessToken = session.getAccessToken().getJwtToken();
          const idToken = session.getIdToken().getJwtToken();
          const refreshToken = session.getRefreshToken().getToken();
          const issuedAt = session.getIdToken().getIssuedAt();
          const exp = session.getIdToken().getExpiration();
          const tokens = {
            accessToken: {
              jwtToken: accessToken,
            },
            idToken: {
              jwtToken: idToken,
              payload: {
                exp,
                issuedAt,
              },
            },
            refreshToken: {
              token: refreshToken,
            },
          };
          thunkAPI.dispatch(setTokens(tokens));
          user.getUserAttributes((err, attributes) => {
            if (err) return reject(err);

            const userData = {
              email: attributes.find((attr) => attr.Name === 'email')?.Value || '',
              name: attributes.find((attr) => attr.Name === 'name')?.Value || '',
            };
            return resolve(userData);
          });
        },
        onFailure: (err) => reject(err.message || 'Authentication failed'),
      });
    })
);
const resetTokens = (tokens, thunkAPI) => {
  try {
    const { email, membership } = getUserDetails(tokens.idToken.jwtToken);
    const cognitoUser = new CognitoUser({
      Username: email,
      Pool: userPool,
    });
    const refreshToken = new CognitoRefreshToken({ RefreshToken: tokens.refreshToken.token });
    cognitoUser.refreshSession(refreshToken, (err, session) => {
      if (err) {
        return;
      }
      tokens.accessToken.jwtToken = session.getAccessToken().getJwtToken();
      tokens.idToken = {
        jwtToken: session.getIdToken().getJwtToken(),
        payload: {
          issuedAt: session.getIdToken().getIssuedAt(),
          exp: session.getIdToken().getExpiration(),
        },
      };
      tokens.refreshToken.token = session.getRefreshToken().getToken();
      thunkAPI.dispatch(setTokens(tokens));
      // eslint-disable-next-line no-use-before-define
      thunkAPI.dispatch(setMembership(membership));
    });
  } catch (e) {
    // console.log(e);
  }
};

export const fetchUserData = createAsyncThunk('user/fetchUserData', async (tokens, thunkAPI) => {
  const response = await fetchUser({ tokens }, thunkAPI);
  const { status } = response;
  const body = await response.json();
  if (status === 200) {
    return thunkAPI.fulfillWithValue(body);
  }
  return thunkAPI.rejectWithValue(body);
});

// export const fetchAuthUserQRByID = createAsyncThunk('user/fetchAuthUserQRByID', async (params, thunkAPI) => {
//   console.log('xxxxx');
//   const response = await fetchAuthQR(params, thunkAPI);
//   const { status } = response;
//   const body = await response.json();
//   if (status === 200) {
//     return thunkAPI.fulfillWithValue(body);
//   }
//   return thunkAPI.rejectWithValue(body);
// });

export const fetchUserQRByID = createAsyncThunk('user/fetchUserQRByID', async (id, thunkAPI) => {
  const response = await fetchQR(id, thunkAPI);
  const { status } = response;
  const body = await response.json();
  if (status === 200) {
    return thunkAPI.fulfillWithValue(body);
  }
  return thunkAPI.rejectWithValue(body);
});

export const fetchUserQRByIDwithAuth = createAsyncThunk('user/fetchUserQRByID', async (params, thunkAPI) => {
  const response = await fetchAuthQR(params, thunkAPI);
  const { status } = response;
  const body = await response.json();
  if (status === 200) {
    return thunkAPI.fulfillWithValue(body);
  }
  return thunkAPI.rejectWithValue(body);
});

export const createUser = createAsyncThunk('user/createUser', async (tokens, thunkAPI) => {
  const response = await createUserApi({ tokens }, thunkAPI);
  const { status } = response;
  const body = await response.json();
  if (status === 201) {
    await resetTokens(tokens, thunkAPI);
    return thunkAPI.fulfillWithValue(body);
  }
  return thunkAPI.rejectWithValue(body);
});

export const userSlice = createSlice({
  name: 'user',
  initialState: {
    user: null,
    email: '',
    membership: '',
    isCreated: false,
    creatingLoading: false,
    fetchUserLoading: false,
    fetchQRLoading: false,
    onViewQR: '',
    qr: {},
    info: {},
    error: '',
  },
  reducers: {
    resetUser: (state) => {
      state.email = '';
      state.membership = '';
      state.isCreated = false;
      state.creatingLoading = false;
      state.qr = {};
      state.info = {};
    },
    setOnViewQR: (state, action) => {
      state.onViewQR = action.payload;
    },
    setEmail: (state, action) => {
      // Redux Toolkit allows us to write "mutating" logic in reducers. It
      // doesn't actually mutate the state because it uses the Immer library,
      // which detects changes to a "draft state" and produces a brand new
      // immutable state based off those changes.
      // Also, no return statement is required from these functions.
      state.email = action.payload;
    },
    setMembership: (state, action) => {
      state.membership = action.payload;
    },
    logout: (state) => {
      state.user = null;
    },
    setError: (state) => {
      state.error = '';
    },
    setQRData: (state, action) => {
      state.qr[action.payload.index] = action.payload;
    },
  },
  extraReducers: (builder) => {
    // Add reducers for additional action types here, and handle loading state as needed
    builder
      .addCase(signInUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(signInUser.fulfilled, (state, action) => {
        state.user = action.payload;
        state.loading = false;
      })
      .addCase(signInUser.rejected, (state, action) => {
        state.error = action.error.message;
        state.loading = false;
      });

    builder.addCase(createUser.fulfilled, (state) => {
      state.isCreated = true;
      state.creatingLoading = false;
    });
    builder.addCase(createUser.pending, (state) => {
      state.creatingLoading = true;
    });
    builder.addCase(createUser.rejected, (state) => {
      state.creatingLoading = false;
    });
    builder.addCase(fetchUserQRByID.fulfilled, (state, action) => {
      state.qr[action.payload.id] = action.payload;
      state.fetchQRLoading = false;
    });
    builder.addCase(fetchUserQRByID.pending, (state) => {
      state.fetchQRLoading = true;
    });
    builder.addCase(fetchUserQRByID.rejected, (state) => {
      state.fetchQRLoading = false;
    });

    builder.addCase(fetchUserData.fulfilled, (state, action) => {
      state.info = action.payload;
      state.fetchUserLoading = false;
    });
    builder.addCase(fetchUserData.pending, (state) => {
      state.fetchUserLoading = true;
    });
    builder.addCase(fetchUserData.rejected, (state) => {
      state.info = {};
      state.fetchUserLoading = false;
    });
  },
});

// Action creators are generated for each case reducer function
export const { setOnViewQR, setEmail, resetUser, setMembership, logout, setError, setQRData } = userSlice.actions;

export default userSlice.reducer;
