import React from 'react';
import { Skeleton, Box } from '@mui/material';
import { styled } from '@mui/material/styles';
import PropTypes from 'prop-types';

const BoxStyled = styled(Box)(({ theme }) => ({
  color: theme.palette.mode === 'light' ? 'white' : 'gray',
  background: theme.palette.mode === 'light' ? 'gray' : 'white',
}));
export default function QRCardSkeleton({ loading }) {
  return (
    loading && (
      <BoxStyled className="cardItem">
        <Box className="upperCard">
          <Box style={{ flex: 1, textTransform: 'capitalize' }}>
            <Skeleton animation="wave" variant="rectangular" width={200} height={30} />
            <Skeleton animation="wave" style={{ marginTop: '10px' }} variant="rectangular" width={150} height={15} />
          </Box>
          <Box style={{ display: 'flex' }}>
            <Skeleton animation="wave" className="qrimage" variant="rectangular" width={75} height={75} />
          </Box>
        </Box>
        <Box className="bottomCard">
          <Skeleton animation="wave" style={{ marginTop: '7px' }} variant="rectangular" width={180} height={20} />
          <Skeleton animation="wave" style={{ marginTop: '7px' }} variant="rectangular" width={150} height={15} />
          <Skeleton animation="wave" style={{ marginTop: '7px' }} variant="rectangular" width={100} height={15} />
        </Box>
      </BoxStyled>
    )
  );
}

QRCardSkeleton.propTypes = {
  loading: PropTypes.bool,
};

QRCardSkeleton.defaultProps = {
  loading: true,
};
