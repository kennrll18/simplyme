import React, { useState } from 'react';
import { Avatar, Box, SwipeableDrawer, Tooltip } from '@mui/material';
import PropTypes from 'prop-types';
import AvatarUpload from './AvatarUpload';

function AvatarField({ setPhoto, photo, handleSaveBlob }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const handleSaveImage = (pic) => {
    setPhoto(pic);
    setDrawerOpen(false);
  };
  const toggleDrawer = (open) => (event) => {
    if (event.type === 'keydown' && (event.key === 'Tab' || event.key === 'Shift')) {
      return;
    }
    setDrawerOpen(open);
  };
  return (
    <Box className="photoWrapper">
      <Tooltip title="Change your avatar">
        <Box className="avatarWrapper" onClick={toggleDrawer(true)}>
          <Avatar className="lgAvatar" src={photo} />
        </Box>
      </Tooltip>

      <Box className="photoText">
        <Box>Display photo</Box>
        <Box className="grayText">Tip: Make yourself easily remembered by adding a clear and professional photo</Box>
      </Box>
      <SwipeableDrawer
        anchor="bottom"
        style={{
          background: 'rgb(243 242 242)',
        }}
        PaperProps={{
          style: {
            minHeight: 'calc(100% - 10px)',
            borderTopLeftRadius: '20px',
            borderTopRightRadius: '20px',
            maxWidth: '700px',
            margin: '0 auto',
          },
        }}
        open={drawerOpen}
        onClose={() => toggleDrawer(false)}
        onOpen={() => toggleDrawer(true)}
      >
        <div className="p-4" role="presentation" onClick={() => toggleDrawer(false)} onKeyDown={toggleDrawer(false)}>
          <AvatarUpload handleSaveBlob={handleSaveBlob} handleClose={setDrawerOpen} handleSaveImage={handleSaveImage} />
        </div>
      </SwipeableDrawer>
    </Box>
  );
}

AvatarField.propTypes = {
  setPhoto: PropTypes.func,
  handleSaveBlob: PropTypes.func,
  photo: PropTypes.string,
};
AvatarField.defaultProps = {
  setPhoto: () => {},
  handleSaveBlob: () => {},
  photo: '',
};

export default AvatarField;
