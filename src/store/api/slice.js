import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { Mutex } from 'async-mutex';
import { API_URL, BASE_URL, refreshParameterBody } from '../../config/settings.js';
import { setTokens } from '../auth/slice.js';

// create a new mutex
const mutex = new Mutex();

const baseQuery = fetchBaseQuery({
  baseUrl: API_URL,
  prepareHeaders: (headers, { getState }) => {
    const { idToken } = getState().auth.tokens || {};

    if (idToken) {
      headers.set('authorization', `Bearer ${(idToken || {}).jwtToken}`);

      headers.set('Content-Type', 'application/json');
    }

    return headers;
  },
});

const unauthedQuery = fetchBaseQuery({
  baseUrl: BASE_URL,
});

const baseQueryWithReAuth = async (args, api, extraOptions) => {
  // wait until the mutex is available without locking it
  await mutex.waitForUnlock();
  let result = await baseQuery(args, api, extraOptions);

  const { tokens: currentTokens } = api.getState().auth;
  const todayTime = new Date().getTime();

  if (result.error && result.error.status === 401) {
    // checking whether the mutex is locked
    if (!mutex.isLocked()) {
      const release = await mutex.acquire();

      try {
        const refreshResult = await unauthedQuery(
          {
            url: '/oauth2/token',
            method: 'POST',
            headers: {
              'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: `${refreshParameterBody}&refresh_token=${currentTokens.refreshToken.token}`,
          },
          api,
          extraOptions
        );

        const refreshedTokens = {
          ...currentTokens,
          accessToken: {
            jwtToken: refreshResult.data.access_token,
          },
          idToken: {
            jwtToken: refreshResult.data.id_token,
            payload: {
              ...currentTokens.idToken.payload,
              exp: todayTime / 1000 + refreshResult.data.expires_in,
            },
          },
        };

        // store the new tokens
        api.dispatch(setTokens(refreshedTokens));

        // retry the initial request
        result = await baseQuery(args, api, extraOptions);
      } catch (err) {
        // eslint-disable-next-line no-console
        console.error(err);
      } finally {
        release();
      }
    } else {
      await mutex.waitForUnlock();
      result = await baseQuery(args, api, extraOptions);
    }
  }

  return result;
};

export const baseApi = createApi({
  tagTypes: ['Search', 'Contacts'],
  refetchOnFocus: true,
  refetchOnReconnect: true,
  reducerPath: 'api',
  baseQuery: baseQueryWithReAuth,
  endpoints: () => ({}),
});
