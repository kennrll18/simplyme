import React from 'react';
import { Box, Container } from '@mui/material';
import { styled } from '@mui/material/styles';
import { KeyboardArrowLeft } from '@mui/icons-material';
import Header from './Header';
import PeopleCardSkeleton from './PeopleCardSkeleton';

const BoxStyled = styled(Box)(({ theme }) => ({
  color: theme.palette.mode === 'light' ? 'gray' : 'white',
  background: theme.palette.mode === 'light' ? 'white' : 'gray',
}));
export default function PeoplePageSkeleton() {
  return (
    <>
      <Header icon={<KeyboardArrowLeft color="primary" />} title="People" />
      <Container className="settingsPage" component="main" maxWidth="xs">
        <BoxStyled sx={{ height: '50px', bgcolor: 'background.paper' }} className="settingsList" />
        <Box style={{ overflow: 'auto' }}>
          <PeopleCardSkeleton />
          <PeopleCardSkeleton />
          <PeopleCardSkeleton />
          <PeopleCardSkeleton />
        </Box>
      </Container>
    </>
  );
}
