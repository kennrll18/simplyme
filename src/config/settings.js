import { CognitoUserPool } from 'amazon-cognito-identity-js';

// DEV
// const CLIENT_ID = '3vdgf3gckm51j9b1ef866vcrun';
// const USER_POOL_ID = 'us-east-1_gTIvuT950';
// const BASE_URL = 'https://auth.simplyme.code200.dev';
// const BASE_URL = 'https://devworldmeetname.auth.us-east-1.amazoncognito.com';
// const API_URL = 'https://api.simplyme.code200.dev';

const CLIENT_ID = '1ldun94vok60adrjmbobd6lp13';
const USER_POOL_ID = 'us-east-1_BAIa0EEDY';
const BASE_URL = 'https://auth.worldmeetname.com';
const API_URL = 'https://api.worldmeetname.com';
// const CALLBACK_URL = 'http://localhost:5000'
const CALLBACK_URL = 'https%3A%2F%2Fworldmeetname.com%2Faccount';
const FORGOT_PASSWORD_URL = `${BASE_URL}/forgotPassword?client_id=${CLIENT_ID}&response_type=code&scope=aws.cognito.signin.user.admin+email+openid+phone&redirect_uri=${CALLBACK_URL}`;
const refreshParameterBody = `grant_type=refresh_token&client_id=${CLIENT_ID}`;
const tokenUrl = `${BASE_URL}/oauth2/token`;
const userPool = new CognitoUserPool({
  UserPoolId: USER_POOL_ID,
  ClientId: CLIENT_ID,
});
const colorMap = {
  purple: '#9a06f2',
  indigo: '#5f49f2',
  blue: '#527af2',
  green: '#06f26d',
  yellow: '#ffd600',
  orange: '#f28909',
  red: '#f2220e',
};
const cardColorMap = {
  purple: 'linear-gradient(#4c37a0, #9a06f2, #4c37a0)',
  indigo: 'linear-gradient(#473c73, #5f49f2, #473c73)',
  blue: 'linear-gradient(#374e6e, #527af2, #374e6e)',
  green: 'linear-gradient(#376e45, #06f26d, #376e45)',
  yellow: 'linear-gradient(#aa9f23, #ffd600, #aa9f23)',
  orange: 'linear-gradient(#a05c14, #f28909, #a05c14)',
  red: 'linear-gradient(#9d2d1e, #f2220e, #9d2d1e)',
};

export {
  colorMap,
  userPool,
  cardColorMap,
  tokenUrl,
  refreshParameterBody,
  API_URL,
  BASE_URL,
  CLIENT_ID,
  USER_POOL_ID,
  FORGOT_PASSWORD_URL,
};
