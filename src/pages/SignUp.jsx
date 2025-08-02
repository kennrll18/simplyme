import React, { useState } from 'react';
import { CognitoUserAttribute } from 'amazon-cognito-identity-js';
import { useFormik } from 'formik';
import { useNavigate } from 'react-router-dom';
import * as Yup from 'yup';
import { useDispatch } from 'react-redux';
import { Alert, Button, TextField, Link, Box, Typography, Container } from '@mui/material';
import Header from '../components/Header';
import { userPool } from '../config/settings';
import { setEmail } from '../store/user/slice';
import { setCred } from '../store/auth/slice';
import './SignUp.css';
import useTitle from '../components/useTitle';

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

export default function SignUp() {
  useTitle('Sign up');
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [error, setError] = useState('');
  const handleSubmit = (values) => {
    const email = values.email.trim();
    const password = values.password.trim();
    const attributeList = [
      new CognitoUserAttribute({
        Name: 'email',
        Value: email,
      }),
    ];
    userPool.signUp(email, password, attributeList, null, (err) => {
      if (err) {
        setError(err.message || JSON.stringify(err));
        return;
      }
      dispatch(setEmail(email));
      dispatch(setCred({ email, password }));
      navigate('/signup/confirmation');
    });
  };

  const formik = useFormik({
    initialValues: {
      email: '',
      password: '',
      confirmPassword: '',
    },
    validationSchema: Yup.object({
      email: Yup.string().email('Invalid email address').required('Required'),
      password: Yup.string()
        .required('No password provided.')
        .matches(/[0-9]/, 'Password requires a number')
        .matches(/[a-z]/, 'Password requires a lowercase letter')
        .matches(/[A-Z]/, 'Password requires an uppercase letter')
        .matches(/[^\w]/, 'Password requires a symbol')
        .min(8, 'Password is too short. There should be 8 chars minimum.'),
      confirmPassword: Yup.string().oneOf([Yup.ref('password'), null], 'Must match "password" field value'),
    }),
    onSubmit: (values) => {
      handleSubmit(values);
    },
  });

  return (
    <Container component="main" maxWidth="xs">
      <Header title="Sign up" />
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
          label="Email"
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
          error={formik.values.password !== '' && !!formik.errors.password}
          helperText={formik.errors.password}
        />

        <Typography className="grayText passwordInfo">
          Include a mix of uppercase and lowercase letters, at least one number, and special character
        </Typography>
        <TextField
          margin="normal"
          required
          fullWidth
          name="confirmPassword"
          label="Confirm Password"
          type="password"
          id="confirmPassword"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.confirmPassword}
          error={!!formik.errors.confirmPassword}
          helperText={formik.values.confirmPassword !== '' && formik.errors.confirmPassword}
          autoComplete="current-password"
        />
        {error && <Alert severity="error">{error}</Alert>}
        <Box className="signUpText">By continuing, you agree to our Privacy Policy and Terms of Use</Box>
        <Button className="signUpButton primary" type="submit" fullWidth variant="contained" sx={{ mt: 3, mb: 2 }}>
          Sign Up
        </Button>
        <Box className="signInText" onClick={() => navigate('/signin')}>
          {/* @TODO - Is there a better MUI element? */}
          {/* eslint-disable-next-line jsx-a11y/anchor-is-valid */}
          <Link className="grayText signInText ">Already have an account? Sign in</Link>
        </Box>
      </Box>
      <Copyright sx={{ mt: 8, mb: 4 }} />
    </Container>
  );
}
