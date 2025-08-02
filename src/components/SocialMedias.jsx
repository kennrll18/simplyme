import React from 'react';
import PropTypes from 'prop-types';
import { ListItemIcon, ListItem, ListItemButton, ListItemText } from '@mui/material';
import {
  DragIndicator,
  KeyboardArrowRight,
  GitHub,
  Instagram,
  LinkedIn,
  Pinterest,
  X,
  YouTube,
} from '@mui/icons-material';
import TikTokIcon from './TikTokIcon';

function SocialMedias({ socialLinks, handleClick, handleSort, dragSocialMedia, draggedOverSocialMedia }) {
  const iconMap = {
    LinkedIn: <LinkedIn />,
    GitHub: <GitHub />,
    Pinterest: <Pinterest />,
    X: <X />,
    Youtube: <YouTube />,
    Instagram: <Instagram />,
    TikTok: <TikTokIcon className="tikTokIcon" color="rgb(172, 172, 172)" />,
  };
  const VisibleTikTok = <TikTokIcon className="tikTokIcon" color="#000" />;
  return (
    <>
      {socialLinks.map((item, index) => (
        <ListItem key={item.name} disablePadding>
          <ListItemButton
            draggable
            onClick={() => handleClick(index)}
            // eslint-disable-next-line
            onDragStart={() => (dragSocialMedia.current = index)}
            // eslint-disable-next-line
            onDragEnter={() => (draggedOverSocialMedia.current = index)}
            onDragEnd={handleSort}
            onDragOver={(e) => e.preventDefault()}
            disablePadding
            className={item.visible ? 'listItem visible' : 'listItem'}
          >
            <ListItemIcon disablePadding className={item.visible ? 'listIcon visible' : 'listIcon'}>
              <DragIndicator sx={{ mt: '12px' }} className={item.visible ? 'listIcon visible' : 'listIcon'} />
            </ListItemIcon>
            <ListItemText
              disableTypography
              className="listItemText"
              primary={
                <div className="wrapper">
                  <div className="text">
                    {item.name === 'TikTok' && item.visible && VisibleTikTok}
                    {item.name === 'TikTok' && !item.visible && iconMap[item.name]}
                    {item.name !== 'TikTok' && iconMap[item.name]}
                    &nbsp;&nbsp;
                    {item.name}
                  </div>
                  <div className="icon">
                    <KeyboardArrowRight />
                  </div>
                </div>
              }
            />
          </ListItemButton>
        </ListItem>
      ))}
    </>
  );
}

SocialMedias.propTypes = {
  socialLinks: PropTypes.arrayOf(
    PropTypes.shape({
      url: PropTypes.string,
      name: PropTypes.string,
    })
  ),
  dragSocialMedia: PropTypes.shape({
    current: PropTypes.number,
  }),
  draggedOverSocialMedia: PropTypes.shape({
    current: PropTypes.number,
  }),
  handleSort: PropTypes.func,
  handleClick: PropTypes.func,
};

SocialMedias.defaultProps = {
  socialLinks: [],
  dragSocialMedia: null,
  draggedOverSocialMedia: null,
  handleSort: () => {},
  handleClick: () => {},
};

export default SocialMedias;
