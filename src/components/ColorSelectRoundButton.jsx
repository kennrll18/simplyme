import React from 'react';
import { Box } from '@mui/material';
import PropTypes from 'prop-types';
import './ColorSelectRoundButton.css';
import { colorMap } from '../config/settings';

function ColorSelectRoundButton({ color, activeColor, handleClickColorSelect }) {
  const buttonColor = {
    backgroundColor: colorMap[color],
  };

  return (
    <Box
      className={['colorSelectRoundButton', color === activeColor ? 'active' : '']}
      style={buttonColor}
      onClick={handleClickColorSelect}
    />
  );
}

ColorSelectRoundButton.propTypes = {
  color: PropTypes.string,
  activeColor: PropTypes.string,
  handleClickColorSelect: PropTypes.func,
};

ColorSelectRoundButton.defaultProps = {
  color: '',
  activeColor: '',
  handleClickColorSelect: () => {},
};

export default ColorSelectRoundButton;
