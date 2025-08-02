import React, { useState } from 'react';
import { CognitoUser, AuthenticationDetails } from 'amazon-cognito-identity-js';
import { useFormik } from 'formik';
import { useNavigate } from 'react-router-dom';
import * as Yup from 'yup';
import { useSelector, useDispatch } from 'react-redux';
import { Snackbar, LinearProgress, Alert, Button, TextField, Link, Box, Typography, Container } from '@mui/material';
import Header from '../components/Header';
import { userPool } from '../config/settings.js';
import { createUser } from '../store/user/slice.js';
import { setCred } from '../store/auth/slice';
import './SignUpConfirmation.css';
import useTitle from '../components/useTitle.jsx';

function Copyright(props) {
  return (
    <Typography variant="body2" color="text.secondary" align="center" {...props}>
      {'Copyright © '}
      <Link color="inherit" href="https://qrprofile.info/">
        World meet Name
      </Link>{' '}
      {new Date().getFullYear()}.
    </Typography>
  );
}

export default function SignUpConfirmation() {
  useTitle('Confirm sign up ');
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const userEmail = useSelector((state) => state.user.email);
  const cred = useSelector((state) => state.auth.cred);
  // const userEmail = 'test@gmail.com';
  const [error, setError] = useState('');
  const [loadingNewCode, setLoadingNewCode] = useState(false);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [redirectingOpen, setRedirectingOpen] = useState(false);

  const signInUserAutomatically = () => {
    const cognitoUser = new CognitoUser({
      Username: userEmail,
      Pool: userPool,
    });

    const authenticationDetails = new AuthenticationDetails({
      Username: userEmail,
      Password: cred.password,
    });
    cognitoUser.authenticateUser(authenticationDetails, {
      onSuccess: (loginResult) => {
        const accessToken = loginResult.getAccessToken().getJwtToken();
        const idToken = loginResult.getIdToken().getJwtToken();
        const refreshToken = loginResult.getRefreshToken().getToken();
        const issuedAt = loginResult.getIdToken().getIssuedAt();
        const exp = loginResult.getIdToken().getExpiration();
        dispatch(setCred({}));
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
        // @TODO move createUser when name is created in the customize page
        dispatch(createUser(tokens));
        navigate('/welcome');
      },
      onFailure: (err) => {
        setError(err.message || JSON.stringify(err));
        setLoadingNewCode(false);
      },
    });
  };
  const handleSubmit = () => {
    setError('');
    const userData = {
      Username: userEmail,
      Pool: userPool,
    };
    const cognitoUser = new CognitoUser(userData);
    // @TODO - figure out a better way to get the values of the formik form
    // eslint-disable-next-line no-use-before-define
    cognitoUser.confirmRegistration(formik.values.code, true, (err) => {
      if (err) {
        setError(err.message || JSON.stringify(err));
        return;
      }
      setRedirectingOpen(true);
      signInUserAutomatically();
      // setTimeout(() => navigate("/signin"), 2000);
    });
  };
  const handleNewCode = () => {
    setLoadingNewCode(true);
    const userData = {
      Username: userEmail,
      Pool: userPool,
    };
    const cognitoUser = new CognitoUser(userData);
    cognitoUser.resendConfirmationCode((err) => {
      if (err) {
        setError(err.message || JSON.stringify(err));
        setLoadingNewCode(false);
        return;
      }
      setSnackbarOpen(true);
      setTimeout(() => {
        setLoadingNewCode(false);
        setSnackbarOpen(false);
      }, 1000);
    });
  };

  const formik = useFormik({
    initialValues: {
      code: '',
    },
    validationSchema: Yup.object({
      code: Yup.string().required('Required'),
    }),
    onSubmit: (values) => {
      handleSubmit(values);
    },
  });

  return (
    <Container component="main" maxWidth="xs">
      <Header title="Confirmation" />
      <Box
        component="form"
        onSubmit={formik.handleSubmit}
        sx={{
          background: 'white',
          display: 'flex',
          flexDirection: 'column',
          gap: 2,
          maxWidth: 400,
          margin: 'auto',
          padding: 2,
          boxShadow: 3,
          borderRadius: 2,
        }}
      >
        <Box
          sx={{
            fontSize: '12px',
            textAlign: 'left',
            mt: 2,
            mb: 2,
          }}
        >
          We have sent a code by email to {userEmail[0]}
          ******@
          {userEmail.split('@')[1][0]}
          ******.
          <br />
          Enter it below to confirm your account.
          <br /> It may be in your spam folder.
        </Box>
        <TextField
          margin="normal"
          required
          fullWidth
          id="code"
          label="Verification code"
          name="code"
          autoFocus
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.code}
          error={formik.errors.code}
          helperText={formik.values.code !== '' && formik.errors.code}
        />
        {error && <Alert severity="error">{error}</Alert>}
        <Button className="signUpButton" type="submit" fullWidth variant="contained" sx={{ mt: 3, mb: 2 }}>
          Confirm Account
        </Button>
        <Box className="signInText">
          {/* @TODO - is there a better MUI component to use here */}
          {/* eslint-disable-next-line jsx-a11y/anchor-is-valid */}
          <Link onClick={handleNewCode} className="grayText signInText">
            Didn&apos;t receive a code? Send a code
            {loadingNewCode && <LinearProgress color="inherit" />}
          </Link>
        </Box>
      </Box>
      <Snackbar
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
        open={snackbarOpen}
        onClose={() => setSnackbarOpen(false)}
        message="Verification code sent"
      />
      <Snackbar
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
        open={redirectingOpen}
        onClose={() => setRedirectingOpen(false)}
        message="Thank you for verifying. Redirecting to onboarding..."
      />
      <Copyright sx={{ mt: 8, mb: 4 }} />
    </Container>
  );
}
