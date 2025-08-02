import React from 'react';
import PropTypes from 'prop-types'; // ES6
import { Grid, Typography, Avatar, Box } from '@mui/material';
import { StarBorder } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { formatDaysAgo } from '../utils/formatTime';

export default function PeopleCard({ name, img, username, userTitle, userCompany, addedOnDate }) {
  const navigate = useNavigate();
  return (
    <Box
      onClick={() => navigate(`/n/${username}`)}
      padding="5px"
      sx={{ bgcolor: 'background.paper' }}
      className="cardsSettings"
    >
      <Grid container>
        <Grid className="avatarPosition" item xs={2}>
          <Avatar alt={name} src={img} />
        </Grid>
        <Grid item xs={9}>
          <Typography textAlign="left">
            {name}
            <Box sx={{ color: 'gray', fontSize: '10px' }}>@{username}</Box>
          </Typography>
          <Typography className="grayText">{userTitle}</Typography>
          <Typography className="grayText">{userCompany}</Typography>
        </Grid>
        <Grid item xs={1}>
          <StarBorder />
        </Grid>
      </Grid>
      <Grid container>
        <Grid sx={{ paddingTop: '20px', paddingLeft: '60px' }} item xsOffset={4}>
          <Typography className="grayText">Added {formatDaysAgo(addedOnDate)}</Typography>
        </Grid>
      </Grid>
    </Box>
  );
}

PeopleCard.propTypes = {
  name: PropTypes.string.isRequired,
  img: PropTypes.string,
  username: PropTypes.string.isRequired,
  userTitle: PropTypes.string.isRequired,
  userCompany: PropTypes.string.isRequired,
  addedOnDate: PropTypes.number.isRequired,
};

PeopleCard.defaultProps = {
  img: '',
};
