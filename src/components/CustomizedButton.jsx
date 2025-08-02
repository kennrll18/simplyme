import React from 'react';
import { Button } from '@mui/material';
import PropTypes from 'prop-types';
import { styled } from '@mui/material/styles';
import './CustomizedButton.css';

function button(props) {
  const { children } = props;

  return <Button {...props}>{children}</Button>;
}
const CustomizedButton = styled(button)(({ theme }) => ({
  color: theme.palette.mode === 'light' ? 'white' : 'black',
  background: theme.palette.mode === 'light' ? 'gray' : 'white',
}));

CustomizedButton.propTypes = {
  color: PropTypes.string,
  type: PropTypes.string,
  children: PropTypes.oneOfType([PropTypes.arrayOf(PropTypes.node), PropTypes.node]).isRequired,
};

CustomizedButton.defaultProps = {
  color: '',
  type: 'submit',
};

export default CustomizedButton;
