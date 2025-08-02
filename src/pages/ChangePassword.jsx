import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { KeyboardArrowLeft } from '@mui/icons-material';
import { Box, Button, Container, TextField, Typography } from '@mui/material';
import { CognitoUser, AuthenticationDetails } from 'amazon-cognito-identity-js';
import { userPool } from '../config/settings';

import Header from '../components/Header';
import useTitle from '../components/useTitle';

const cognitoUser = userPool.getCurrentUser();
// Function to get the current Cognito User
function getCognitoUser(username) {
  const userData = {
    Username: username, // User's username (dynamically fetched or passed)
    Pool: userPool,
  };
  return new CognitoUser(userData);
}

// Function to change password

function ChangePasswordForm() {
  useTitle('Change Password');
  const navigate = useNavigate();
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');

  function changePasswordFunction(op, np, onSuccess, onFailure) {
    const { username } = cognitoUser;
    const user = getCognitoUser(username);

    const authDetails = new AuthenticationDetails({
      Username: username,
      Password: op, // Old password for authentication
    });

    user.authenticateUser(authDetails, {
      onSuccess: () => {
        // eslint-disable-next-line
        user.changePassword(op, np, (err, result) => {
          if (err) {
            onFailure(err.message);
            return;
          }
          onSuccess('Password changed successfully');
          setOldPassword('');
          setNewPassword('');
          setTimeout(() => navigate('/account'), 2000);
        });
      },
      onFailure: (err) => {
        onFailure(err.message);
      },
    });
  }
  // Assume you have the logged-in user's username stored somewhere
  //   const username = '<USERNAME>'; // Replace with actual username or pull dynamically

  const handleChangePassword = (e) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      setMessage("Passwords don't match");
      return;
    }

    changePasswordFunction(
      oldPassword,
      newPassword,
      (successMessage) => {
        setMessage(successMessage);
      },
      (errorMessage) => {
        setMessage(`Error: ${errorMessage}`);
      }
    );
  };

  return (
    <Container component="main" maxWidth="xs">
      <Header icon={<KeyboardArrowLeft color="primary" />} title="Change Password" />
      <Box
        component="form"
        onSubmit={handleChangePassword}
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
          label="Old Password"
          type="password"
          variant="outlined"
          value={oldPassword}
          onChange={(e) => setOldPassword(e.target.value)}
          required
          fullWidth
        />
        <TextField
          label="New Password"
          type="password"
          variant="outlined"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          required
          fullWidth
        />
        <TextField
          label="Confirm New Password"
          type="password"
          variant="outlined"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
          fullWidth
        />

        <Button type="submit" variant="contained" color="primary" fullWidth sx={{ marginTop: 2 }}>
          Change Password
        </Button>

        {message && (
          <Typography variant="body2" color="error" align="center" sx={{ marginTop: 2 }}>
            {message}
          </Typography>
        )}
      </Box>
    </Container>
  );
}

export default ChangePasswordForm;
