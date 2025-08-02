import React from 'react';
import PropTypes from 'prop-types';
import { ListItemIcon, ListItem, ListItemButton, ListItemText } from '@mui/material';
import { DragIndicator, KeyboardArrowRight } from '@mui/icons-material';

function FeaturedLinks({ featuredLinks, handleSort, handleClick, dragFeaturedLink, draggedOverFeaturedLink }) {
  return (
    <>
      {featuredLinks.map(
        (item, index) =>
          item && (
            // eslint-disable-next-line react/no-array-index-key
            <ListItem key={item.name + index} disablePadding>
              <ListItemButton
                onClick={() => handleClick(index)}
                sx={{ mt: '12px' }}
                draggable
                // eslint-disable-next-line
                onDragStart={() => (dragFeaturedLink.current = index)}
                // eslint-disable-next-line
                onDragEnter={() => (draggedOverFeaturedLink.current = index)}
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
                      <div className="text">{item.name || 'Add a link'}</div>
                      <div className="icon">
                        <KeyboardArrowRight />
                      </div>
                    </div>
                  }
                />
              </ListItemButton>
            </ListItem>
          )
      )}
    </>
  );
}

FeaturedLinks.propTypes = {
  featuredLinks: PropTypes.arrayOf(
    PropTypes.shape({
      url: PropTypes.string,
      name: PropTypes.string,
      visible: PropTypes.bool,
    })
  ),
  handleSort: PropTypes.func,
  dragFeaturedLink: PropTypes.shape({
    current: PropTypes.number,
  }),
  draggedOverFeaturedLink: PropTypes.shape({
    current: PropTypes.number,
  }),
  handleClick: PropTypes.func,
};

FeaturedLinks.defaultProps = {
  featuredLinks: [],
  handleClick: () => {},
  dragFeaturedLink: null,
  draggedOverFeaturedLink: null,
  handleSort: () => {},
};

export default FeaturedLinks;
