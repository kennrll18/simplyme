import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { Box, Typography, Button } from '@mui/material';
import OpenInFullIcon from '@mui/icons-material/OpenInFull';
import './QRBox.css';

export default function QRBox({ id, toggleDrawer }) {
  const useDeviceType = () => {
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
      const userAgent = navigator.userAgent.toLowerCase();
      const mobileKeywords = ['iphone', 'ipad', 'android', 'blackberry', 'windows phone'];
      setIsMobile(mobileKeywords.some((keyword) => userAgent.includes(keyword)));
    }, []);

    return isMobile ? 'mobile' : 'desktop';
  };
  return (
    <Box
      style={{
        zIndex: 1300,
        maxWidth: '400px',
        minWidth: '300px',
        margin: '0 auto',
      }}
    >
      <img id="qrimage" className="qrimage" height="255" alt="user profile qr code" />
      <br />
      <Typography color={(theme) => theme.palette.primary.contrastText}>
        https://{`${window.location.host}/n/${id}`}
      </Typography>
      <br />
      <br />
      {useDeviceType() === 'desktop' && (
        <Button
          sx={{ textTransform: 'capitalize' }}
          variant="contained"
          onClick={toggleDrawer}
          endIcon={<OpenInFullIcon />}
        >
          Expand
        </Button>
      )}
    </Box>
  );
}

QRBox.propTypes = {
  id: PropTypes.string.isRequired,
  toggleDrawer: PropTypes.func,
};

QRBox.defaultProps = {
  toggleDrawer: () => null,
};
