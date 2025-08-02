import { grey } from '@mui/material/colors';
import { styled } from '@mui/material/styles';

const DivWrapper = styled('div')(({ theme }) => ({
  backgroundColor: theme.palette.mode === 'light' ? '#f2f2f2' : grey[800],
  color: theme.palette.mode === 'light' ? 'black' : 'white',
  height: '100%',
  maxWidth: '544px',
  margin: 'auto',
}));

export default DivWrapper;
