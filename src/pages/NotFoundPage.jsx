import React from 'react';
import { Report } from '@mui/icons-material';
import { Button, Typography, Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import useTitle from '../components/useTitle';

function NotFoundPage() {
  useTitle('Not found');
  const navigate = useNavigate();
  const handleButton = () => {
    // if logged in go to profile
    // else home page
    navigate('/account');
  };
  return (
    <main>
      <Box padding="20px">
        <Report sx={{ height: '120px', fontSize: '100px' }} />
        <Typography>This page does not exist</Typography>
        <Typography textAlign="center" sx={{ fontSize: '10px' }}>
          Please check your URL or return to the World meet Name home page
        </Typography>
        <Button sx={{ mt: 3, mb: 2 }} variant="contained" className="primary" onClick={handleButton}>
          Go to home page
        </Button>
      </Box>
    </main>
  );
}

export default NotFoundPage;
