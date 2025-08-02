import React, { useEffect } from 'react';
import {
  AccountCircle,
  AddCircle,
  ContactMail,
  DarkMode,
  KeyboardArrowLeft,
  KeyboardArrowRight,
  LogoutOutlined,
  Notifications,
  PermPhoneMsg,
  PrivacyTip,
  Subscriptions,
} from '@mui/icons-material';
import { Switch, ListItemButton, ListItem, List, ListItemIcon, ListItemText, Box, Container } from '@mui/material';
import QrCodeWithLogo from 'qrcode-with-logos';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import QuizIcon from '@mui/icons-material/Quiz';
import { baseApi } from '../store/api/slice';
import { logout, resetUser } from '../store/user/slice';
import { setTokens, setCred } from '../store/auth/slice';
import Header from '../components/Header';
import { cardColorMap, userPool } from '../config/settings';
import './Settings.css';
import { resetForm, setForm, setFromPage, setIsEdit } from '../store/qr/slice';
import { useThemeContext } from '../components/ThemeContext';
import useTitle from '../components/useTitle';

function SettingsPage() {
  useTitle('Settings');
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const qrInfos = useSelector((state) => state.user.qr);
  const qrLinks = useSelector((state) => state.user.info.qrLinks);

  // eslint-disable-next-line
  const { darkMode, toggleTheme } = useThemeContext();
  const createCard = () => {
    dispatch(setIsEdit(false));
    dispatch(resetForm());
    if (qrLinks?.length === 0) {
      navigate('/customize/0');
    } else {
      navigate('/customize/1');
    }
  };
  const handleSignOut = () => {
    const cognitoUser = userPool.getCurrentUser();
    if (cognitoUser != null) {
      cognitoUser.signOut();
    }
    dispatch(setCred({}));
    dispatch(setTokens({}));
    dispatch(resetUser());
    dispatch(logout());
    dispatch(baseApi.util.resetApiState());
    navigate('/');
  };

  const handleSettingsAccountPage = () => {
    navigate('/settings/account');
  };
  const handleSubscription = () => {
    navigate('/settings/subscription');
  };
  const handleContactUs = () => {
    navigate('/contactus');
  };
  const handleFAQ = () => {
    navigate('/faqs');
  };
  const handlePrivacyPolicy = () => {
    navigate('/privacypolicy');
  };
  const generateQRWithImage = async (url, id) => {
    const qrCode = new QrCodeWithLogo({
      content: url,
      width: 380,
      image: document.getElementById(id),
      logo: {
        src: 'https://avatars1.githubusercontent.com/u/28730619?s=460&v=4',
      },
    });
    return qrCode;
  };
  useEffect(() => {
    generateQRWithImage('www.test.com', 'qr1');
    generateQRWithImage('www.test.com', 'qr2');
  });
  return (
    <Container className="settingsPage" component="main" maxWidth="xs">
      <Header icon={<KeyboardArrowLeft color="primary" />} title="Settings" />
      <Box sx={{ bgcolor: 'background.paper' }} className="settingsList">
        <List disablePadding>
          <ListItem disablePadding>
            <ListItemButton onClick={handleSettingsAccountPage} disablePadding className="listItem">
              <ListItemIcon disablePadding className="listIcon">
                <AccountCircle />
              </ListItemIcon>
              <ListItemText disableTypography className="listItemText" primary="Account and security" />
            </ListItemButton>
          </ListItem>
          <ListItem disablePadding>
            <ListItemButton disabled className="listItem">
              <ListItemIcon onClick={toggleTheme} className="listIcon">
                <DarkMode />
              </ListItemIcon>
              <ListItemText disableTypography className="listItemText" primary="Dark Mode" />
              <Switch color="secondary" />
            </ListItemButton>
          </ListItem>
          <ListItem disablePadding>
            <ListItemButton disabled onClick={handleSubscription} className="listItem">
              <ListItemIcon className="listIcon">
                <Subscriptions />
              </ListItemIcon>
              <ListItemText disableTypography className="listItemText" primary="Subscriptions" />
            </ListItemButton>
          </ListItem>
          <ListItem disablePadding>
            <ListItemButton disabled className="listItem">
              <ListItemIcon className="listIcon">
                <Notifications />
              </ListItemIcon>
              <ListItemText disableTypography className="listItemText" primary="Notification settings" />
            </ListItemButton>
          </ListItem>
        </List>
      </Box>

      <Box sx={{ bgcolor: 'background.paper' }} className="cardsSettings">
        <List disablePadding>
          <ListItem disablePadding>
            <ListItemButton className="listItem">
              <ListItemIcon className="listIcon">
                <ContactMail />
              </ListItemIcon>
              <ListItemText disableTypography className="listItemText" primary="Manage Cards" />
            </ListItemButton>
          </ListItem>

          {qrLinks?.map((item) => (
            <ListItem disablePadding sx={{}}>
              <ListItemButton
                onClick={() => {
                  dispatch(setIsEdit(true));
                  dispatch(setFromPage('settings'));
                  dispatch(
                    setForm({
                      ...qrInfos[item],
                    })
                  );
                  navigate('/customize/1');
                }}
                sx={{ height: '100px' }}
                className="listItem"
              >
                <ListItemIcon className="listIcon">
                  <Box
                    sx={{
                      backgroundImage: cardColorMap[qrInfos[item].cardColor],
                      height: '60px',
                      width: '90px',
                      marginRight: '20px',
                      paddingLeft: '8px',
                      fontSize: '11px',
                      paddingTop: '5px',
                      // marginBottom: '30px',
                      color: 'white',
                      borderRadius: '7px',
                    }}
                  >
                    World meet Name
                  </Box>
                </ListItemIcon>
                <ListItemText>
                  <div>{qrInfos[item].id}</div>

                  <div style={{ fontSize: '12px' }}>{qrInfos[item].type}</div>
                  <br />
                  <div style={{ fontSize: '13px' }}>{qrInfos[item].private ? 'Card is private' : 'Card is public'}</div>
                </ListItemText>
                <ListItemText disableTypography className="listItemText" primary={item.name} />
                <KeyboardArrowRight />
              </ListItemButton>
            </ListItem>
          ))}
          {qrLinks?.length < 2 && (
            <ListItem disablePadding>
              <ListItemButton className="listItem last">
                <ListItemIcon className="listIcon">
                  <AddCircle />
                </ListItemIcon>
                <ListItemText
                  disableTypography
                  onClick={createCard}
                  className="listItemText"
                  primary="Create a QR card"
                />
              </ListItemButton>
            </ListItem>
          )}
          {/* <ListItem disablePadding>
            <ListItemButton disabled className="listItem last">
              <ListItemIcon className="listIcon">
                <AddCircle />
              </ListItemIcon>
              <ListItemText
                disableTypography
                onClick={handleSubscription}
                className="listItemText"
                primary="Upgrade to create more cards!"
              />
            </ListItemButton>
          </ListItem> */}
        </List>
      </Box>

      <Box sx={{ bgcolor: 'background.paper' }} className="logout">
        {/* <List disablePadding>
          <ListItem disablePadding>
            <ListItemButton className="listItem last">
              Unlock more posibilities
              <br />
              to expand your network!
            </ListItemButton>
          </ListItem>
        </List>
        <List disablePadding>
          <ListItem disablePadding>
            <ListItemButton className="listItem last">
              <ListItemText disableTypography className="listItemText" primary="Get Premium Now" />
            </ListItemButton>
          </ListItem>
        </List> */}
      </Box>
      <Box sx={{ bgcolor: 'background.paper' }} className="logout">
        <List disablePadding>
          <ListItem disablePadding>
            <ListItemButton onClick={handleFAQ} className="listItem">
              <ListItemIcon className="listIcon">
                <QuizIcon />
              </ListItemIcon>
              <ListItemText disableTypography className="listItemText" primary="FAQs" />
            </ListItemButton>
          </ListItem>
          <ListItem disablePadding>
            <ListItemButton onClick={handleContactUs} className="listItem">
              <ListItemIcon className="listIcon">
                <PermPhoneMsg />
              </ListItemIcon>
              <ListItemText disableTypography className="listItemText" primary="Contact us" />
            </ListItemButton>
          </ListItem>
          <ListItem disablePadding>
            <ListItemButton onClick={handlePrivacyPolicy} className="listItem last">
              <ListItemIcon className="listIcon">
                <PrivacyTip />
              </ListItemIcon>
              <ListItemText disableTypography className="listItemText" primary="Privacy Policy" />
            </ListItemButton>
          </ListItem>
        </List>
      </Box>
      <Box sx={{ bgcolor: 'background.paper' }} className="logout">
        <List disablePadding>
          <ListItem disablePadding>
            <ListItemButton onClick={handleSignOut} className="listItem last">
              <ListItemIcon className="listIcon">
                <LogoutOutlined />
              </ListItemIcon>
              <ListItemText disableTypography className="listItemText" primary="Logout" />
            </ListItemButton>
          </ListItem>
        </List>
      </Box>
    </Container>
  );
}

export default SettingsPage;
