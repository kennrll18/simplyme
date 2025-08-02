import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { Box, Dialog, Stack, Divider } from '@mui/material';
import {
  Email,
  Facebook,
  Instagram,
  KeyboardArrowRight,
  LinkedIn,
  Pinterest,
  Reddit,
  Telegram,
  WhatsApp,
  X,
} from '@mui/icons-material';
import { useSelector } from 'react-redux';
import './ShareComponent.css';

// @TODO - use the var?
// eslint-disable-next-line no-unused-vars
function ShareComponent({ isOpen, handleOpen, pathname }) {
  const [copyText, setCopyText] = useState('Copy');
  const qrId = useSelector((state) => state.user.onViewQR);
  let thisURL = window.location.origin + window.location.pathname;
  if (window.location.pathname === '/profile') {
    thisURL = `${window.location.origin}/n/${qrId}`;
  }
  const shareUrl = {
    li: {
      url: 'https://www.LinkedIn.com/shareArticle?mini=true&url=&summary=',
      text: 'Share on LinkedIn',
      icon: <LinkedIn />,
    },
    fb: {
      url: 'https://www.facebook.com/share.php?u=',
      text: 'Share on Facebook',
      icon: <Facebook />,
    },
    ig: {
      url: 'https://www.instagram.com/?url=',
      text: 'Share on Instagram',
      icon: <Instagram />,
    },
    rd: {
      url: 'https://www.reddit.com/submit?url=&title=',
      text: 'Share on Reddit',
      icon: <Reddit />,
    },
    pt: {
      url: 'https://www.pinterest.com/pin/create/button/?url=&media=&description=',
      text: 'Share on Pinterest',
      icon: <Pinterest />,
    },
    tg: {
      url: 'https://t.me/share/url?text=&url=',
      text: 'Share on Telegram',
      icon: <Telegram />,
    },
    ws: {
      url: 'https://api.whatsapp.com/send?text=%0a%0a',
      text: 'Share on WhatsApp',
      icon: <WhatsApp />,
    },
    x: {
      url: 'https://twitter.com/intent/tweet?text=',
      text: 'Share on X',
      icon: <X />,
    },
  };
  const email =
    'mailto:?subject=World%20meet%20Name&body=Check%20out%20my%World%20meet%20Name%3A%0Ahttps%3A//worldmeetname.come/n/';
  const handleClick = () => {
    navigator.clipboard.writeText(thisURL);
    setCopyText('Copied');
    setTimeout(() => {
      setCopyText('Copy');
    }, 1000);
  };
  const handleClose = () => {
    handleOpen(false);
  };
  return (
    <Dialog className="shareDialog" open={isOpen} onClose={handleClose}>
      <Box className="shareDialog">
        <Box className="header">
          <b>Share World meet Name</b>
        </Box>
        <Stack
          direction={{ xs: 'column', sm: 'column' }}
          spacing={{ xs: 1, sm: 2, md: 4 }}
          divider={
            <Divider
              sx={{
                marginTop: '0px !important', // Ensures no top margin
              }}
              orientation="horizontal"
              flexItem
            />
          }
        >
          {Object.keys(shareUrl).map((item) => (
            <div key={item}>
              <a className="shareLinkWrapper" href={`${shareUrl[item].url}${thisURL}`} target="_black">
                <span className="shareIcon">{shareUrl[item].icon}</span>
                <span className="urlLink">{shareUrl[item].text}</span>
                <span className="rightArrow">
                  <KeyboardArrowRight />
                </span>
              </a>
            </div>
          ))}
          <div>
            <a className="shareLinkWrapper" href={email}>
              <span className="shareIcon">
                <Email />
              </span>
              <span className="urlLink">Share via Email</span>
              <span className="rightArrow">
                <KeyboardArrowRight />
              </span>
            </a>
          </div>
          {/* @TODO - this should probably be some kind of button */}
          {/* eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions */}
          <div className="copyWrapper" onClick={handleClick}>
            <div className="userLink">{`${thisURL}`}</div>
            <div className={copyText === 'Copy' ? 'copyText' : 'copiedText'}>{copyText}</div>
          </div>
        </Stack>
      </Box>
    </Dialog>
  );
}

ShareComponent.propTypes = {
  isOpen: PropTypes.bool,
  handleOpen: PropTypes.func.isRequired,
  pathname: PropTypes.string,
};

ShareComponent.defaultProps = {
  isOpen: false,
  pathname: '',
};

export default ShareComponent;
