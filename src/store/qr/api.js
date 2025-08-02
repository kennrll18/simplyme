import { API_URL } from '../../config/settings.js';
import { authFetch } from '../../utils/index.js';

const fetchQR = async (id) => {
  const result = await fetch(`${API_URL}/o/qr/${id}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });
  return result;
};

const fetchAuthQR = async (params, thunkAPI) => {
  const { tokens, id } = params;
  const result = await authFetch(
    tokens,
    {
      url: `${API_URL}/qr/${id}`,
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

const isQRValid = async (id) => {
  const result = await fetch(`${API_URL}/o/qr/valid/${id}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });
  return result;
};

export { fetchQR, isQRValid, fetchAuthQR };
