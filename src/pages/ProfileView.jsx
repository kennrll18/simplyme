import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import QrCodeWithLogo from 'qrcode-with-logos';
import { Global } from '@emotion/react';
import { SwipeableDrawer } from '@mui/material';
import QRCard from '../components/QRCard';
import QRDrawerContent from '../components/QRDrawerContent';
import './ProfileView.css';
import QRBox from '../components/QRBox';

const drawerBleeding = 106;
export default function ProfileView({ loading, qrInfo }) {
  const [open, setOpen] = useState(true);
  const toggleDrawer = () => {
    setOpen(!open);
  };
  // const generateQR = async text => {
  //   await generateQRWithImage(url);
  //   // try {
  //   //   const qr = await QRCode.toDataURL(text);
  //   //   setCode(qr);

  //   // } catch (err) {
  //   //   console.error(err);
  //   // }
  // };
  const generateQRWithImage = async () => {
    const qrCode = new QrCodeWithLogo({
      content: window.location.href,
      width: 380,
      image: document.getElementById('qrimage'),
      // logo: {
      //   src: 'https://avatars1.githubusercontent.com/u/28730619?s=460&v=4'
      // }
    });

    return qrCode;
  };
  // useEffect(() => {
  //   if (qrInfo.id === '') {
  //     console.log(qrInfo);
  //   }
  // }, [qrInfo]);
  useEffect(() => {
    generateQRWithImage();
  });
  return (
    <div className="mainBody profile">
      <Global
        styles={{
          '.MuiDrawer-root > .MuiPaper-root': {
            height: `calc(50% - ${drawerBleeding}px)`,
            overflow: 'visible',
          },
        }}
      />
      {open && qrInfo && <QRCard qrInfo={qrInfo} loading={loading} />}
      {!open && qrInfo.id !== '' && <QRBox toggleDrawer={toggleDrawer} id={qrInfo.id} />}
      <SwipeableDrawer
        anchor="bottom"
        PaperProps={{
          style: {
            minHeight: 'calc(90% - 300px)',
            borderTopLeftRadius: '20px',
            borderTopRightRadius: '20px',
            maxWidth: '700px',
            margin: '0 auto',
          },
        }}
        hideBackdrop
        open={loading || open}
        onClose={toggleDrawer}
        onOpen={toggleDrawer}
        swipeAreaWidth={drawerBleeding}
        disableSwipeToOpen={false}
        ModalProps={{
          keepMounted: true,
        }}
      >
        {qrInfo && (
          <QRDrawerContent
            handleDrawerClose={() => {
              setOpen(!open);
            }}
            qrInfo={qrInfo}
            loading={loading}
          />
        )}
      </SwipeableDrawer>
    </div>
  );
}

ProfileView.propTypes = {
  qrInfo: PropTypes.shape({
    id: PropTypes.string,
    cardColor: PropTypes.string,
    displayName: PropTypes.string,
    description: PropTypes.string,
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
  }),
  loading: PropTypes.bool,
};

ProfileView.defaultProps = {
  loading: null,
  qrInfo: {},
};
