import React, { useState } from 'react';
import { useFormik } from 'formik';
import { useNavigate } from 'react-router-dom';
import * as Yup from 'yup';
import { useDispatch, useSelector } from 'react-redux';
import { KeyboardArrowLeft } from '@mui/icons-material';
import { LinearProgress, Alert, Button, TextField, Link, Box, Typography, Container } from '@mui/material';
import Header from '../components/Header';
import { FORGOT_PASSWORD_URL } from '../config/settings.js';
import { setError, signInUser } from '../store/user/slice';
// import { setTokens } from '../store/auth/slice';
import './SignIn.css';
import useTitle from '../components/useTitle.jsx';
// import { getUserDetails } from '../utils/index.js';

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

export default function SignIn() {
  useTitle('Sign in');
  const navigate = useNavigate();
  const dispatch = useDispatch();
  // const [error, setError] = useState('');
  const { error, user } = useSelector((state) => state.user);
  const [loading, setLoading] = useState(false);
  const handleSubmit = (values) => {
    setLoading(true);
    const email = values.email.trim();
    const password = values.password.trim();
    dispatch(signInUser({ email, password }));
  };
  const handleSignUp = () => {
    navigate('/signup');
  };

  // useEffect is better
  if (user) {
    setTimeout(() => {
      setLoading(false);
      navigate('/account');
    }, 1500);
    dispatch(setError(''));
  }

  const formik = useFormik({
    initialValues: {
      email: '',
      password: '',
      confirmPassword: '',
    },
    validationSchema: Yup.object({
      email: Yup.string().email('Invalid email address').required('Required'),
      password: Yup.string().required('No password provided.'),
    }),
    onSubmit: (values) => {
      handleSubmit(values);
    },
  });

  return (
    <Container component="main" maxWidth="xs">
      <Header icon={<KeyboardArrowLeft color="primary" />} title="Sign In" />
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
        <TextField
          margin="normal"
          required
          fullWidth
          id="email"
          label="Email Address"
          name="email"
          autoComplete="email"
          // autoFocus
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.email}
          error={!!formik.errors.email}
          helperText={formik.values.email !== '' && formik.errors.email}
        />
        <TextField
          sx={{ mb: 0 }}
          margin="normal"
          required
          fullWidth
          name="password"
          label="Password"
          type="password"
          id="password"
          autoComplete="current-password"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.password}
          error={formik.errors.password}
          helperText={formik.values.password !== '' && formik.errors.password}
        />
        <Box className="signInLinks">
          <Link href={FORGOT_PASSWORD_URL} variant="body2">
            Forgot password?
          </Link>
        </Box>
        {/* <FormControlLabel
              control={<Checkbox value="remember" color="primary" />}
              label="Remember me"
            /> */}
        {error && <Alert severity="error">{error}</Alert>}
        <Button className="signInButton" type="submit" fullWidth variant="contained" sx={{ mt: 3, mb: 2 }}>
          Sign In
        </Button>
        {loading && <LinearProgress color="inherit" />}
        <Box className="signUpLink" onClick={handleSignUp}>
          {/* @TODO - Is there a better MUI element? */}
          {/* eslint-disable-next-line jsx-a11y/anchor-is-valid */}
          <Link variant="body2">Need an account? Sign Up</Link>
        </Box>
      </Box>
      <Copyright sx={{ mt: 8, mb: 4 }} />
    </Container>
  );
}
