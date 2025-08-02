import React from 'react';
import { Button, Typography, Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { setIsEdit } from '../store/qr/slice';

function NoQRCard() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const handleButton = () => {
    dispatch(setIsEdit(false));
    navigate('/customize/0');
  };
  return (
    <main>
      <Box padding="20px">
        <Typography textAlign="center">You have no QR Card</Typography>
        <Button sx={{ mt: 3, mb: 2 }} variant="contained" className="primary" onClick={handleButton}>
          Create Here
        </Button>
      </Box>
    </main>
  );
}

export default NoQRCard;
