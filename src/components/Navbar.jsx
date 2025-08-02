import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Box, Typography, Menu, IconButton, MenuItem, Snackbar, Alert } from '@mui/material';
import {
  AddCard,
  ContactPage,
  Contacts,
  CreditScoreOutlined,
  Home,
  Login,
  // People,
  Person2,
  Settings,
  Share,
} from '@mui/icons-material';
import Quiz from '@mui/icons-material/Quiz';
import MenuIcon from '@mui/icons-material/Menu';
import './Navbar.css';
import { useSelector } from 'react-redux';
import { useAddContactMutation, useSearchContactQuery, useRemoveContactMutation } from '../store/contacts/slice';
import ShareComponent from './ShareComponent';

function Navbar() {
  const [anchorEl, setAnchorEl] = useState(null);
  const [open, setOpen] = useState(false);

  const user = useSelector((state) => state.user.user);
  const [isOpen, setIsOpen] = useState(false);
  const [isRemoveOpen, setIsRemoveOpen] = useState(false);
  const [addContact] = useAddContactMutation();
  const [removeContact] = useRemoveContactMutation();

  const qrOnDisplay = useSelector((state) => state.qr.qr);
  // eslint-disable-next-line
  const { data: { contacts = {} } = {}, isLoading } = useSearchContactQuery({ search: qrOnDisplay.id });

  const navigate = useNavigate();
  const location = useLocation();
  const { pathname } = location;

  // Paths to be excluded from page
  const withoutHamburgerMenu = ['/customize'];
  // useEffect(() => {
  //   if (window.location.pathname.includes('/n/')) {
  //     setIsAdded(contacts.length > 0);
  //   }
  // }, [contacts]);
  // @TODO - is this needed?
  // eslint-disable-next-line no-unused-vars

  const handleMenu = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleAddPeople = () => {
    addContact({
      name: qrOnDisplay.displayName,
      qrLink: qrOnDisplay.id,
      subtext1: qrOnDisplay.subtext1,
      subtext2: qrOnDisplay.subtext2,
    });
    setOpen(true);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };
  const handleAccount = () => {
    navigate('/account');
    handleClose();
  };
  const handleFaqs = () => {
    navigate('/faqs');
    handleClose();
  };
  const handleMain = () => {
    navigate('/');
    handleClose();
  };
  // const handleShare = () => {
  //   setIsOpen(true);
  //   handleClose();
  // };
  const handleSettings = () => {
    navigate('/settings');
    handleClose();
  };
  const handleSignin = () => {
    navigate('/signin');
    handleClose();
  };
  // const handleSignUp = () => {
  //   navigate('/signup');
  //   handleClose();
  // };
  const handleContactUs = () => {
    navigate('/contactus');
    handleClose();
  };
  const handlePeople = () => {
    navigate('/people');
    handleClose();
  };
  const handleDeletePeople = () => {
    removeContact({
      qrLink: qrOnDisplay.id,
    });
    setIsRemoveOpen(true);
  };

  if (withoutHamburgerMenu.some((item) => pathname.includes(item))) return null;

  return (
    <div className="menuList" style={{ position: 'relative', zIndex: 1300 }}>
      <Box sx={{ p: '0px 20px 0px 0px', display: 'flex', alignItems: 'center', textAlign: 'center' }}>
        <Typography
          sx={{ flex: 1, minWidth: 100, textAlign: 'left', color: (theme) => theme.palette.primary.contrastText }}
          ml={1}
          fontSize="12px"
        >
          <a className="flexA" href="/">
            <img height="70" src="/worldmeetname.png" alt="logo" />
            <div className="worldMeetName">
              <div>World</div>
              <div className="meet">meet</div>
              <div>Name</div>
            </div>
          </a>
        </Typography>

        {window.location.pathname.includes('/n/') && (
          <>
            <IconButton
              onClick={() => setIsOpen(true)}
              sx={{ color: (theme) => theme.palette.primary.contrastText }}
              size="large"
              edge="end"
            >
              <Share />
            </IconButton>
            {user &&
              (contacts.length <= 0 ? (
                <IconButton
                  onClick={handleDeletePeople}
                  sx={{ color: (theme) => theme.palette.primary.contrastText }}
                  size="large"
                  edge="end"
                >
                  <CreditScoreOutlined />
                </IconButton>
              ) : (
                <IconButton
                  onClick={handleAddPeople}
                  sx={{ color: (theme) => theme.palette.primary.contrastText }}
                  size="large"
                  edge="end"
                >
                  <AddCard />
                </IconButton>
              ))}
          </>
        )}
        {/* {window.location.pathname === '/account' && (
          <>
            <IconButton
              sx={{ color: (theme) => theme.palette.primary.contrastText }}
              onClick={() => navigate('/people')}
              color="inherit"
              size="large"
              edge="end"
            >
              <People />
            </IconButton>
            <IconButton
              sx={{ color: (theme) => theme.palette.primary.contrastText }}
              onClick={() => setIsOpen(true)}
              color="inherit"
              size="large"
              edge="end"
            >
              <Share />
            </IconButton>
          </>
        )} */}

        <IconButton
          size="large"
          aria-label="menu"
          sx={{ width: '40px', ml: '5px', color: (theme) => theme.palette.primary.contrastText }}
          onClick={(event) => {
            handleMenu(event);
          }}
        >
          <MenuIcon />
        </IconButton>
      </Box>

      <ShareComponent isOpen={isOpen} handleOpen={(bool) => setIsOpen(bool)} pathname={pathname} />
      <Menu
        id="menu-appbar"
        anchorEl={anchorEl}
        anchorOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
        keepMounted
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
        open={Boolean(anchorEl)}
        onClose={handleClose}
      >
        <MenuItem className={pathname === '/' ? 'selected' : ''} onClick={handleMain}>
          <Home />
          &nbsp; Home
        </MenuItem>
        {user && (
          <MenuItem className={pathname.includes('account') ? 'selected' : ''} onClick={handleAccount}>
            <Person2 />
            &nbsp; Account
          </MenuItem>
        )}
        {/* {pathname.includes('/n/') && (
          <MenuItem onClick={handleShare}>
            <ShareIcon />
            &nbsp; Share
          </MenuItem>
        )} */}
        {!user && (
          <>
            <MenuItem className={pathname.includes('signin') ? 'selected' : ''} onClick={handleSignin}>
              <Login />
              &nbsp; Sign in
            </MenuItem>
            {/* <MenuItem className={pathname.includes('signup') ? 'selected' : ''} onClick={handleSignUp}>
              <Login />
              &nbsp; Sign Up
            </MenuItem> */}
          </>
        )}

        {user && (
          <MenuItem className={pathname.includes('people') ? 'selected' : ''} onClick={handlePeople}>
            <Contacts />
            &nbsp; People
          </MenuItem>
        )}
        {user && (
          <MenuItem className={pathname.includes('settings') ? 'selected' : ''} onClick={handleSettings}>
            <Settings />
            &nbsp; Settings
          </MenuItem>
        )}
        <MenuItem className={pathname.includes('contactus') ? 'selected' : ''} onClick={handleContactUs}>
          <ContactPage />
          &nbsp; Contact Us
        </MenuItem>
        <MenuItem className={pathname.includes('faqs') ? 'selected' : ''} onClick={handleFaqs}>
          <Quiz />
          &nbsp; FAQs
        </MenuItem>
      </Menu>
      <Snackbar
        anchorOrigin={{ vertical: 'top', horizontal: 'left' }}
        open={open}
        autoHideDuration={3000}
        onClose={() => setOpen(false)}
        message="Added"
      >
        <Alert onClose={() => setOpen(false)} severity="success">
          Added
        </Alert>
      </Snackbar>
      <Snackbar
        anchorOrigin={{ vertical: 'top', horizontal: 'left' }}
        open={isRemoveOpen}
        autoHideDuration={3000}
        onClose={() => setIsRemoveOpen(false)}
        message="Deleted"
      />
    </div>
  );
}

export default Navbar;
