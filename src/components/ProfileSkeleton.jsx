// @TODO - remove unused vars
/* eslint-disable no-unused-vars */
import React from 'react';
import { Skeleton, Box, Button, SwipeableDrawer, Container } from '@mui/material';

export default function ProfileSkeleton() {
  return (
    <Box
      className="skeleton cardItem"
      style={{
        zIndex: 1300,
        maxWidth: '320px',
        minWidth: '300px',
        margin: '0 auto',
      }}
    >
      <Skeleton animation="wave" width="100%" height="100%" />
    </Box>
  );
}
