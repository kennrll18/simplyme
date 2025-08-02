import { API_URL } from '../../config/settings.js';
import { authFetch } from '../../utils/index.js';

const fetchUser = async (params, thunkAPI) => {
  const { tokens } = params;
  const result = await authFetch(
    tokens,
    {
      url: `${API_URL}/users/self`,
      param: {
        method: 'get',
        headers: {
          'Content-Type': 'application/json',
        },
      },
    },
    thunkAPI
  );
  return result;
};

const createUserApi = async (params, thunkAPI) => {
  const { tokens } = params;
  const result = await authFetch(
    tokens,
    {
      url: `${API_URL}/users`,
      param: {
        method: 'post',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: 'John Doe',
        }),
      },
    },
    thunkAPI
  );
  return result;
};

export { fetchUser, createUserApi };
