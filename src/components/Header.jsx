import React from 'react';
import { useNavigate } from 'react-router-dom';
import PropTypes from 'prop-types';
import { Box, Typography } from '@mui/material';
import './Header.css';

export default function Header({ title, icon }) {
  const navigate = useNavigate();
  const handleBack = () => {
    if (window.location.pathname.includes('settings')) {
      navigate('/account');
      return;
    }
    navigate(-1);
  };
  return (
    <Box className="header" component="section">
      {icon && (
        <Box onClick={handleBack} className="icon">
          {icon}
        </Box>
      )}
      <Box className="title">
        <Typography variant="subtitle1" color="primary">
          {title}
        </Typography>
      </Box>
    </Box>
  );
}

Header.propTypes = {
  title: PropTypes.string.isRequired,
  icon: PropTypes.element,
};

Header.defaultProps = {
  icon: '',
};
