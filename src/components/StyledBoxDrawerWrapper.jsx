// import { grey } from '@mui/material/colors';
import { styled } from '@mui/material/styles';

const StyledBoxDrawerWrapper = styled('div')(({ theme }) => ({
  backgroundColor: theme.palette.mode === 'light' ? '#f2f2f2' : '#333333',
  color: theme.palette.mode === 'light' ? 'black' : 'white',
}));

export default StyledBoxDrawerWrapper;
