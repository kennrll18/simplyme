import React from 'react';
import { Box, Button, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import PropTypes from 'prop-types';
import './ProgressBar.css';
import { KeyboardArrowLeft, KeyboardArrowRight, Close } from '@mui/icons-material';
import { styled } from '@mui/material/styles';
import { useSelector } from 'react-redux';

const Wrapper = styled('div')(({ theme }) => ({
  backgroundColor: theme.palette.mode === 'light' ? 'white' : '#f2f2f2',
  color: theme.palette.mode === 'light' ? 'black' : 'white',
}));

function ProgressBar(props) {
  const { pageNum, errors, hideNext, title } = props;
  const isEdit = useSelector((state) => state.qr.isEdit);
  const fromPage = useSelector((state) => state.qr.fromPage);
  const qrLinks = useSelector((state) => state.user.info.qrLinks);
  const navigate = useNavigate();
  const array = isEdit ? [1, 2, 3, 4] : [0, 1, 2, 3, 4];
  const progressBars = array.map((num) => (
    <div key={num} className={`progressBar ${num === pageNum ? 'active-step' : ''}`} />
  ));
  const handleNext = () => {
    if (Object.keys(errors).length === 0) {
      navigate(`/customize/${pageNum + 1}`);
    }
  };
  const handleBack = () => {
    if (pageNum === 0) {
      navigate('/account');
      return;
    }
    if (isEdit && pageNum === 1) {
      navigate('/account');
      return;
    }
    if (pageNum === 1 && qrLinks.length > 0) {
      navigate('/account');
      return;
    }
    navigate(`/customize/${pageNum - 1}`);
  };
  const handleCancel = () => {
    // navigate(-pageNum);
    navigate(`/${fromPage}`);
  };
  return (
    <Wrapper>
      <Box className="stepProgress">{progressBars}</Box>
      <Box className="backNextButtons">
        <Box className="back">
          <Button size="small" color="oppositePrimary" onClick={handleBack} disabled={isEdit && pageNum === 1}>
            <KeyboardArrowLeft />
            Back
          </Button>
        </Box>
        {!hideNext && (
          <Box className="next">
            <Button
              size="small"
              onClick={handleNext}
              disabled={pageNum === array.length || Object.keys(errors).length > 0}
            >
              Next
              <KeyboardArrowRight />
            </Button>
          </Box>
        )}
        {isEdit && (
          <Box className="next">
            <Button size="small" onClick={handleCancel}>
              <Close />
            </Button>
          </Box>
        )}
      </Box>
      <Box sx={{ background: 'white', textAlign: 'left', pl: 2 }}>
        <Typography color="oppositePrimary" variant="h5">
          {title}
        </Typography>
      </Box>
    </Wrapper>
  );
}

ProgressBar.propTypes = {
  pageNum: PropTypes.number,
  // eslint-disable-next-line react/forbid-prop-types
  errors: PropTypes.any,
  title: PropTypes.string,
  hideNext: PropTypes.bool,
};

ProgressBar.defaultProps = {
  pageNum: 1,
  errors: null,
  hideNext: true,
  title: '',
};

export default ProgressBar;
