import React from 'react';
import { Skeleton, Grid } from '@mui/material';
import PropTypes from 'prop-types';

export default function SkeletonSocialMediaLinks({ loading }) {
  return (
    loading && (
      <Grid container>
        <Grid item xs={2}>
          <Skeleton animation="wave" style={{ marginTop: '7px' }} variant="rectangular" width={25} height={25} />
        </Grid>
        <Grid item xs={2}>
          <Skeleton animation="wave" style={{ marginTop: '7px' }} variant="rectangular" width={25} height={25} />
        </Grid>
        <Grid item xs={2}>
          <Skeleton animation="wave" style={{ marginTop: '7px' }} variant="rectangular" width={25} height={25} />
        </Grid>
        <Grid item xs={2}>
          <Skeleton animation="wave" style={{ marginTop: '7px' }} variant="rectangular" width={25} height={25} />
        </Grid>
      </Grid>
    )
  );
}

SkeletonSocialMediaLinks.propTypes = {
  loading: PropTypes.bool,
};

SkeletonSocialMediaLinks.defaultProps = {
  loading: true,
};
