import React, { useState } from 'react';
import { Box, Paper, Dialog, Link, Chip, Grid, Avatar, Typography } from '@mui/material';
import PropTypes from 'prop-types';
import QrCodeWithLogo from 'qrcode-with-logos';
import {
  GitHub,
  Pinterest,
  YouTube,
  Instagram,
  X as XIcon,
  LinkedIn,
  // StarBorder,
  // MessageOutlined,
  PhoneOutlined,
  EmailOutlined,
} from '@mui/icons-material';
import UserLink from './UserLink';
import './QRDrawerContent.css';
import QRDrawerContentSkeleton from './QRDrawerContentSkeleton';
import TikTokIcon from './TikTokIcon';
import Puller from './Puller';
import StyledBoxDrawerWrapper from './StyledBoxDrawerWrapper';

const socialMediaIconMap = {
  GitHub: <GitHub color="primary" />,
  Pinterest: <Pinterest color="primary" />,
  Youtube: <YouTube color="primary" />,
  Instagram: <Instagram color="primary" />,
  X: <XIcon color="primary" />,
  LinkedIn: <LinkedIn color="primary" />,
  TikTok: <TikTokIcon className="tikTokIcon" />,
};

const drawerBleeding = 95;

// eslint-disable-next-line
export default function QRDrawerContent({ qrInfo, drawerState, loading, handleDrawerClose, handleDrawerClick }) {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [name, setName] = useState('');
  const [url, setUrl] = useState('');

  const handleOnClose = () => {
    setDialogOpen(false);
  };
  const generateQRWithImage = async (qrUrl) => {
    setTimeout(() => {
      // eslint-disable-next-line no-unused-vars
      const qrCode = new QrCodeWithLogo({
        content: qrUrl,
        width: 380,
        image: document.getElementById('qrLink'),
        // logo: {
        //   src: 'https://avatars1.githubusercontent.com/u/28730619?s=460&v=4'
        // }
      });
    }, 0);
  };
  const SMV = qrInfo.socialMediasVisible ?? true;
  const FLV = qrInfo.featuredLinksVisible ?? true;
  return (
    <>
      <QRDrawerContentSkeleton loading={loading} />
      {!loading && (
        <>
          <StyledBoxDrawerWrapper
            sx={{
              position: 'absolute',
              top: -drawerBleeding,
              borderTopLeftRadius: 20,
              borderTopRightRadius: 20,
              boxShadow: '0px -13px 19px -10px #3f3f3f',
              visibility: 'visible',
              right: 0,
              left: 0,
            }}
          >
            <Puller
              onClick={() => {
                handleDrawerClose(!drawerState);
              }}
            />

            <Grid container className="card">
              <Grid item xs={2} className="avatarWrapper">
                <Avatar sx={{ width: '50px', height: '50px' }} alt={qrInfo?.displayName} src={qrInfo?.avatar} />
              </Grid>
              <Grid item xs={8} className="profileSection">
                <>
                  <div className="cardName">{qrInfo?.displayName}</div>
                  {qrInfo?.subtext1 && <div className="cardCompany">{qrInfo?.subtext1}</div>}
                  {qrInfo?.subtext2 && <div className="cardPosition">{qrInfo?.subtext2}</div>}
                </>
              </Grid>
              {/* <Grid item className="contactsSection" xs={2}>
                <StarBorder />
              </Grid> */}
            </Grid>
          </StyledBoxDrawerWrapper>
          <StyledBoxDrawerWrapper
            sx={{
              px: 2,
              pb: 2,
              pt: '5px',
              mt: '-5px',
              height: '100%',
              overflow: 'auto',
            }}
          >
            <Grid container className="card2">
              <Grid item xs={12}>
                <Grid container>
                  {/* {qrInfo?.phone.visible && qrInfo?.phone && (
                    <Grid item xs={4}>
                      <a href={`sms://+${qrInfo?.phone.internationalCode}${qrInfo?.phone.number}`}>
                        <Chip className="actionButton" icon={<MessageOutlined color="oppositePrimary" />} label="SMS" />
                      </a>
                    </Grid>
                  )} */}
                  {qrInfo?.phone?.visible && qrInfo?.phone?.phone && (
                    <Grid item xs={4}>
                      <a href={`tel:+$${qrInfo?.phone.phone}`}>
                        <Chip className="actionButton" icon={<PhoneOutlined color="primary" />} label="Call" />
                      </a>
                    </Grid>
                  )}
                  {qrInfo?.email?.visible && qrInfo?.email?.email && (
                    <Grid item xs={4}>
                      <a href={`mailto:${qrInfo?.email.email}`}>
                        <Chip className="actionButton" icon={<EmailOutlined color="primary" />} label="Email" />
                      </a>
                    </Grid>
                  )}
                </Grid>
              </Grid>
              <Grid item xs={12} mt={2} className="aboutSection">
                <Typography variant="subtitle2">About</Typography>
                <Typography variant="body2">{qrInfo?.description}</Typography>
              </Grid>
              <Grid item xs={12} mt={2}>
                {qrInfo?.website?.visible && qrInfo?.website?.website && (
                  <Paper className="links">
                    <UserLink
                      key={qrInfo.website.name || 'Link'}
                      image={qrInfo.website.img}
                      href={qrInfo.website.website}
                      name={qrInfo.website.name || 'Link'}
                      handleOnClick={() => {
                        setName(qrInfo.website.name);
                        setUrl(qrInfo.website.website);
                        setDialogOpen(true);
                        generateQRWithImage(qrInfo.website.website);
                      }}
                    />
                  </Paper>
                )}
              </Grid>
              {SMV && (
                <Grid item xs={12} mt={2} className="socialsSection">
                  <Typography variant="subtitle2">Social Media</Typography>
                  <Grid container>
                    {qrInfo?.socialMediaLinks.map(
                      (item) =>
                        item.visible && (
                          <Grid key={item.link} item xs={2}>
                            <Link href={item.link}>{socialMediaIconMap[item.name]}</Link>
                          </Grid>
                        )
                    )}
                  </Grid>
                </Grid>
              )}
              {FLV && (
                <Grid item xs={12} mt={2} className="linksSection">
                  <Typography variant="subtitle2">Links</Typography>
                  <Paper className="links">
                    {qrInfo?.featuredLinks.map(
                      (item) =>
                        item?.visible && (
                          <UserLink
                            handleOnClick={() => {
                              setName(item.name);
                              setUrl(item.link);
                              setDialogOpen(true);
                              generateQRWithImage(item.link);
                            }}
                            key={item.name}
                            image={item.img}
                            href={item.link}
                            name={item.name}
                          />
                        )
                    )}
                  </Paper>

                  <Dialog onClose={handleOnClose} open={dialogOpen}>
                    <h3 style={{ marginBottom: '0px', textAlign: 'center' }}>{name}</h3>
                    <img id="qrLink" className="qrimage" height="255" alt="user profile qr code" />
                    <Box pb={2} textAlign="center">
                      {url}
                    </Box>
                  </Dialog>
                </Grid>
              )}
            </Grid>
          </StyledBoxDrawerWrapper>
        </>
      )}
    </>
  );
}

QRDrawerContent.propTypes = {
  qrInfo: PropTypes.shape({
    id: PropTypes.string,
    cardColor: PropTypes.string,
    displayName: PropTypes.string,
    description: PropTypes.string,
    website: PropTypes.shape({
      visible: PropTypes.bool,
      name: PropTypes.string,
      website: PropTypes.string,
      img: PropTypes.string,
    }),
    phone: PropTypes.shape({
      visible: PropTypes.bool,
      phone: PropTypes.string,
      internationalCode: PropTypes.number,
    }),
    email: PropTypes.shape({
      visible: PropTypes.bool,
      email: PropTypes.string,
    }),
    featuredLinks: PropTypes.arrayOf(
      PropTypes.shape({
        visible: PropTypes.bool,
        name: PropTypes.string,
        link: PropTypes.string,
      })
    ),
    socialMediaLinks: PropTypes.arrayOf(
      PropTypes.shape({
        visible: PropTypes.bool,
        type: PropTypes.string,
        link: PropTypes.string,
      })
    ),
    avatar: PropTypes.string,
    subtext1: PropTypes.string,
    subtext2: PropTypes.string,
    socialMediasVisible: PropTypes.bool,
    featuredLinksVisible: PropTypes.bool,
  }),
  loading: PropTypes.bool,
  handleDrawerClose: PropTypes.func,
  handleDrawerClick: PropTypes.func,
  drawerState: PropTypes.bool,
};

QRDrawerContent.defaultProps = {
  loading: true,
  drawerState: true,
  qrInfo: null,
  handleDrawerClose: () => {},
  handleDrawerClick: () => {},
};
