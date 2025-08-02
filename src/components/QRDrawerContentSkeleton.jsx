import React from 'react';
import { Skeleton, Grid, Avatar } from '@mui/material';
import PropTypes from 'prop-types';
// import { StarBorder } from '@mui/icons-material';
import SkeletonSocialMediaLinks from './SkeletonSocialMediaLinks';
import SkeletonLinks from './SkeletonLinks';
import './QRDrawerContent.css';
import StyledBoxDrawerWrapper from './StyledBoxDrawerWrapper';
import Puller from './Puller';

const drawerBleeding = 95;
export default function QRDrawerContentSkeleton({ loading }) {
  return (
    loading && (
      <>
        <StyledBoxDrawerWrapper
          sx={{
            position: 'absolute',
            top: -drawerBleeding,
            borderTopLeftRadius: 8,
            borderTopRightRadius: 8,
            visibility: 'visible',
            right: 0,
            left: 0,
          }}
        >
          <Puller />

          <Grid container className="card">
            <Grid item xs={2} className="avatarWrapper">
              <Skeleton animation="wave" variant="circular">
                <Avatar />
              </Skeleton>
            </Grid>
            <Grid item xs={8} className="profileSection">
              <>
                <Skeleton animation="wave" style={{ marginTop: '7px' }} variant="rectangular" width={180} height={20} />
                <Skeleton animation="wave" style={{ marginTop: '7px' }} variant="rectangular" width={150} height={15} />
                <Skeleton animation="wave" style={{ marginTop: '7px' }} variant="rectangular" width={100} height={15} />
              </>
            </Grid>
            {/* <Grid item className="contactsSection" xs={2}>
              <StarBorder />
            </Grid> */}
          </Grid>
        </StyledBoxDrawerWrapper>

        <StyledBoxDrawerWrapper
          sx={{
            px: 2,
            pb: 2,
            height: '100%',
            overflow: 'auto',
          }}
        >
          <Grid container className="card2">
            <Grid item xs={12}>
              <Grid container>
                <Grid item xs={4}>
                  <Skeleton
                    sx={{ borderRadius: '10px' }}
                    animation="wave"
                    style={{ marginTop: '7px' }}
                    variant="rectangular"
                    width="90%"
                    height={20}
                  />
                </Grid>
                <Grid item xs={4}>
                  <Skeleton
                    sx={{ borderRadius: '10px' }}
                    animation="wave"
                    style={{ marginTop: '7px' }}
                    variant="rectangular"
                    width="90%"
                    height={20}
                  />
                </Grid>
                <Grid item xs={4}>
                  <Skeleton
                    sx={{ borderRadius: '10px' }}
                    animation="wave"
                    style={{ marginTop: '7px' }}
                    variant="rectangular"
                    width="90%"
                    height={20}
                  />
                </Grid>
              </Grid>
            </Grid>
            <Grid item xs={12} mt={2} className="aboutSection">
              <Skeleton
                sx={{ borderRadius: '10px' }}
                animation="wave"
                style={{ marginTop: '7px' }}
                variant="rectangular"
                width="5%"
                height={10}
              />
            </Grid>
            <Grid item xs={12} mt={2} className="socialsSection">
              <SkeletonSocialMediaLinks loading={loading} />
            </Grid>
            <Grid item xs={12} mt={2} className="linksSection">
              <SkeletonLinks loading={loading} />
            </Grid>
          </Grid>
        </StyledBoxDrawerWrapper>
      </>
    )
  );
}

QRDrawerContentSkeleton.propTypes = {
  loading: PropTypes.bool,
};

QRDrawerContentSkeleton.defaultProps = {
  loading: true,
};
