// @TODO - remove unused vars
/* eslint-disable no-unused-vars */
import React from 'react';
import { Box, Avatar } from '@mui/material';
import { QrCode } from '@mui/icons-material';
import PropTypes from 'prop-types';
import './UserLink.css';

function UserLink({ image, href, name, handleOnClick }) {
  return (
    <div className="linkWrapper">
      <div className="link">
        <a href={href} target="_blank" rel="noreferrer">
          {/* <Avatar className="linkIcon" src={ image || "./vite.svg"}/> */}
          {name}
        </a>
      </div>
      <Box className="qr" onClick={handleOnClick}>
        <QrCode color="secondary" />
      </Box>
    </div>
  );
}

UserLink.propTypes = {
  image: PropTypes.string,
  href: PropTypes.string,
  name: PropTypes.string,
  handleOnClick: PropTypes.func,
};

UserLink.defaultProps = {
  image: '',
  href: '',
  name: 'Random',
  handleOnClick: null,
};

export default UserLink;
