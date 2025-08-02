import { refreshParameterBody, tokenUrl } from '../config/settings.js';
import { setTokens } from '../store/auth/slice.js';

export const getUserDetails = (auth) => {
  try {
    const jwt = atob(auth.split('.')[1]);
    const jwtPayload = JSON.parse(jwt);
    const username = jwtPayload.email || jwtPayload.username;
    const { email, sub } = jwtPayload;
    const displayName = jwtPayload['custom:display_name'];
    const lastName = jwtPayload['custom:first_name'];
    const firstName = jwtPayload['custom:last_name'];
    const membership = jwtPayload['custom:membership'];
    return { username, email, sub, displayName, lastName, firstName, membership };
  } catch (e) {
    return { username: '', email: '', membership: '', lastName: '', firstName: '', displayName: '' };
  }
};

export const authFetch = async (tokens, params, thunkAPI) => {
  const todayTime = new Date().getTime();
  const { idToken, refreshToken } = tokens;
  const { exp } = idToken.payload;
  const { token } = refreshToken;
  let body = tokens;
  let { jwtToken } = idToken;
  if (exp * 1000 < todayTime) {
    const result = await fetch(tokenUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: `${refreshParameterBody}&refresh_token=${token}`,
    });
    body = await result.json();
    jwtToken = body.id_token;
    const newTokens = JSON.parse(JSON.stringify(tokens));
    newTokens.accessToken.jwtToken = body.access_token;
    newTokens.idToken.jwtToken = jwtToken;
    newTokens.idToken.payload.exp = todayTime / 1000 + body.expires_in;
    await thunkAPI.dispatch(setTokens(newTokens));
  }
  const result2 = await fetch(params.url, {
    ...params.param,
    headers: {
      ...(params.param && params.param.headers ? params.param.headers : {}),
      Authorization: `Bearer ${jwtToken}`,
    },
  });
  return result2;
};
