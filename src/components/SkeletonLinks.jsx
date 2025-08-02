import React from 'react';
import { Skeleton } from '@mui/material';
import PropTypes from 'prop-types';

export default function SkeletonLinks({ loading }) {
  return (
    loading && (
      <>
        <Skeleton animation="wave" style={{ marginTop: '5px' }} variant="rectangular" width={300} height={20} />
        <Skeleton animation="wave" style={{ marginTop: '5px' }} variant="rectangular" width={300} height={20} />
        <Skeleton animation="wave" style={{ marginTop: '5px' }} variant="rectangular" width={300} height={20} />
      </>
    )
  );
}

SkeletonLinks.propTypes = {
  loading: PropTypes.bool,
};

SkeletonLinks.defaultProps = {
  loading: true,
};
