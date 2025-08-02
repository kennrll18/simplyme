import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Typography, Grid, Button, Box, Container } from '@mui/material';
import { useDispatch } from 'react-redux';
import Header from '../components/Header';
import './Welcome.css';
import { setForm, setIsEdit } from '../store/qr/slice';
import useTitle from '../components/useTitle';

export default function Welcome() {
  useTitle('Welcome');
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const handleSetupCard = () => {
    dispatch(setIsEdit(false));
    dispatch(setForm({}));
    navigate('/customize/0');
  };

  return (
    <Container component="main" maxWidth="xs">
      <Header title="You're in 🎉" />
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <Box sx={{ mt: 5 }}>
          <Box
            sx={{
              fontSize: '14px',
              mt: 2,
              mb: 2,
            }}
          >
            <Typography color="primary">
              Create your contact card
              <br />
              card with style!
            </Typography>
          </Box>
          <Box className="welcomeCard">
            <Grid container sx={{ display: 'flex' }}>
              <Grid sx={{ height: '20px', justifyContent: 'left', display: 'flex' }} item xs={6}>
                World meet Name
              </Grid>
              <Grid
                item
                xs={6}
                sx={{
                  justifyContent: 'right',
                  display: 'flex',
                  height: '170px',
                  flex: 1,
                }}
              >
                <img className="qrCode" alt="https://worldmeetname.com" height="75" src="./assets/img/qr.JPG" />
              </Grid>
            </Grid>
          </Box>

          <Box>
            <Typography
              color="secondary"
              sx={{
                fontSize: '10px',
                textAlign: 'center',
                mt: 2,
                mb: 2,
              }}
            >
              Create a card now to share your professional <br /> details. Perfect for invites, networking, and more!
            </Typography>
          </Box>
          <Button
            color="primary"
            onClick={handleSetupCard}
            type="submit"
            fullWidth
            variant="contained"
            sx={{ mt: 3, mb: 2 }}
          >
            Set up my card
          </Button>
        </Box>
      </Box>
    </Container>
  );
}
