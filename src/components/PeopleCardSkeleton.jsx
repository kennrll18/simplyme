import React from 'react';
import { Skeleton, Box, Grid } from '@mui/material';
// import { styled } from '@mui/material/styles';
import { StarBorder } from '@mui/icons-material';

export default function PeopleCardSkeleton() {
  return (
    <Box padding="5px" sx={{ bgcolor: 'background.paper' }} className="cardsSettings">
      <Grid container>
        <Grid className="avatarPosition" item xs={2}>
          <Skeleton height="50px" width="50px" animation="wave" variant="circular" />
        </Grid>
        <Grid item xs={9}>
          <Skeleton height="30px" width="120px" animation="wave" variant="rectangular" />
          <Skeleton sx={{ mt: '5px' }} width="100px" animation="wave" variant="rectangular" />
          <Skeleton sx={{ mt: '5px' }} width="150px" animation="wave" variant="rectangular" />
        </Grid>
        <Grid item xs={1}>
          <StarBorder />
        </Grid>
      </Grid>
      <Grid container>
        <Grid sx={{ paddingTop: '20px', paddingLeft: '60px' }} item xsOffset={4}>
          <Skeleton height="10px" width="180px" animation="wave" variant="rectangular" />
        </Grid>
      </Grid>
    </Box>
  );
}
