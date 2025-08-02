import { grey } from '@mui/material/colors';
import { styled } from '@mui/material/styles';

const Puller = styled('div')(({ theme }) => ({
  width: 30,
  height: 6,
  cursor: 'pointer',
  backgroundColor: theme.palette.mode === 'light' ? '#808080' : grey[900],
  borderRadius: 3,
  position: 'absolute',
  top: 8,
  left: 'calc(50% - 15px)',
}));

export default Puller;
