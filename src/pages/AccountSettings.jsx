import React, { useEffect, useState } from 'react';
import { DeleteForever, KeyboardArrowLeft } from '@mui/icons-material';
import {
  ListItemButton,
  ListItem,
  List,
  ListItemIcon,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  ListItemText,
  Box,
  Container,
  Button,
  Typography,
} from '@mui/material';
// import { CognitoUser, AuthenticationDetails } from 'amazon-cognito-identity-js';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { baseApi } from '../store/api/slice';
import { resetUser } from '../store/user/slice';
import { setTokens, setCred } from '../store/auth/slice';
import Header from '../components/Header';
import { userPool } from '../config/settings';
import './AccountSettings.css';

function AccountSettings() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [message, setMessage] = useState('');
  const [email, setEmail] = useState('');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // Fetch current user's email
    const user = userPool.getCurrentUser();
    if (!user) {
      return;
    }
    // eslint-disable-next-line
    user.getSession((err, session) => {
      if (err) {
        console.error('Session error:', err);
        return;
      }
      // eslint-disable-next-line
      user.getUserAttributes((err, attributes) => {
        if (err) {
          console.error('Error getting user attributes:', err);
          return;
        }
        const emailAttr = attributes.find((attr) => attr.Name === 'email');
        if (emailAttr) {
          setEmail(emailAttr.Value);
        }
      });
    });
  }, []);
  const handleDeleteUser = () => {
    const user = userPool.getCurrentUser();
    if (!user) {
      setMessage('No user is currently logged in.');
      return;
    }

    // eslint-disable-next-line
    user.getSession((err, session) => {
      if (err) {
        setMessage(`Error getting session: ${err.message}`);
        return;
      }
      // eslint-disable-next-line
      user.deleteUser((err2, result) => {
        if (err2) {
          setMessage(`Error deleting user: ${err.message}`);
        } else {
          setMessage('User successfully deleted.');
        }
      });
    });
  };
  const handleDelete = () => {
    handleDeleteUser();
    dispatch(setCred({}));
    dispatch(setTokens({}));
    dispatch(resetUser());
    dispatch(baseApi.util.resetApiState());
    navigate('/');
  };

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleConfirmDelete = () => {
    setOpen(false);
    handleDelete();
  };

  const handleChangePassword = () => {
    navigate('/settings/account/changepassword');
  };

  return (
    <Container className="accountPage" component="main" maxWidth="xs">
      <Header icon={<KeyboardArrowLeft color="primary" />} title="Account Settings" />
      <Box sx={{ bgcolor: 'background.paper' }} className="settingsList">
        <List disablePadding>
          <ListItem disablePadding>
            <ListItemButton className="listItem">Email: {email}</ListItemButton>
          </ListItem>
          <ListItem disablePadding>
            <ListItemButton onClick={handleChangePassword} className="listItem">
              Change Password
            </ListItemButton>
          </ListItem>
          <ListItem disablePadding>
            <ListItemButton onClick={handleClickOpen} className="listItem">
              <ListItemText disableTypography className="listItemText" primary="Delete my account?" />
              <ListItemIcon className="listIcon">
                <DeleteForever />
              </ListItemIcon>
            </ListItemButton>
          </ListItem>
        </List>
        {message && (
          <Typography variant="body2" color="error" align="center" sx={{ marginTop: 2 }}>
            {message}
          </Typography>
        )}
      </Box>
      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>Confirm Deletion</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to delete your account? This action cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose} color="primary">
            Cancel
          </Button>
          <Button onClick={handleConfirmDelete} color="secondary" autoFocus>
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
}

export default AccountSettings;
