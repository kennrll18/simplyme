import React from 'react';
import { Box, IconButton } from '@mui/material';
import PropTypes from 'prop-types';
import EditIcon from '@mui/icons-material/Edit';
import QRCardSkeleton from './QRCardSkeleton';
import { cardColorMap } from '../config/settings';
import './QRCard.css';

export default function QRCard({ qrInfo, loading, idName, handleEditButton }) {
  return loading ? (
    <QRCardSkeleton loading={loading} />
  ) : (
    <Box
      className="cardItem"
      sx={{
        backgroundImage: cardColorMap[qrInfo?.cardColor || 'purple'],
        border: 'solid thin rgb(243 242 242)',
      }}
    >
      <Box className="upperCard">
        <Box style={{ flex: 1 }}>
          <Box sx={{ textTransform: 'capitalize' }}>World meet Name</Box>
          <Box>@{qrInfo?.id}</Box>
        </Box>
        <Box style={{ display: 'flex' }}>
          <img id={`qrimage${idName}`} className="qrimage" height="75" alt="skeleton" />
        </Box>
      </Box>
      <Box className="bottomCard">
        <div>
          <div className="cardName">{qrInfo?.displayName}</div>
          {qrInfo?.subtext1 && <div className="cardCompany">{qrInfo?.subtext1}</div>}
          {qrInfo?.subtext2 && <div className="cardPosition">{qrInfo?.subtext2}</div>}
        </div>
        {handleEditButton && (
          <IconButton
            style={{ marginLeft: 'auto' }}
            className="edit-button"
            edge="end"
            color="inherit"
            aria-label="edit"
            onClick={handleEditButton}
          >
            <EditIcon />
          </IconButton>
        )}
      </Box>
    </Box>
  );
}

QRCard.propTypes = {
  qrInfo: PropTypes.shape({
    id: PropTypes.string,
    displayName: PropTypes.string,
    cardColor: PropTypes.string,
    subtext1: PropTypes.string,
    subtext2: PropTypes.string,
    type: PropTypes.string,
  }),
  loading: PropTypes.bool,
  idName: PropTypes.string,
  handleEditButton: PropTypes.func,
};

QRCard.defaultProps = {
  qrInfo: null,
  loading: true,
  idName: '',
  handleEditButton: null,
};
