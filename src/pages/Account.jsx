import React, { useEffect, useState } from 'react';
// https://github.com/import-js/eslint-plugin-import/issues/2266
/* eslint-disable import/no-unresolved */
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import { useSelector, useDispatch } from 'react-redux';
import { SwipeableDrawer } from '@mui/material';
import { Global } from '@emotion/react';
import QrCodeWithLogo from 'qrcode-with-logos';
import { useNavigate } from 'react-router-dom';
import QRCard from '../components/QRCard';
import NoQRCard from '../components/NoQRCard';
import QRDrawerContent from '../components/QRDrawerContent';
import './Account.css';
import { fetchUserData, fetchUserQRByIDwithAuth, setOnViewQR } from '../store/user/slice';
import { setForm, setFromPage, setIsEdit } from '../store/qr/slice';
import QRBox from '../components/QRBox';
import useTitle from '../components/useTitle';

const drawerBleeding = 106;
function Account() {
  useTitle('My Account');
  const fetchUserLoading = useSelector((state) => state.user.fetchUserLoading);
  const navigate = useNavigate();
  const loading = useSelector((state) => state.user.fetchQRLoading);
  const qrInfos = useSelector((state) => state.user.qr);
  const qrLinks = useSelector((state) => state.user.info.qrLinks);

  const tokens = useSelector((state) => state.auth.tokens);

  const [open, setOpen] = useState(true);
  const [selectedQRIndex, setSelectedQRIndex] = useState(0);
  // TODO: use lazy query instead of fetchAuthUserQRByID
  // const [getQRQuery, { data, isFetching }] = useLazyGetQRQuery();
  const dispatch = useDispatch();
  const toggleDrawer = () => {
    setOpen(!open);
  };
  const handleEditButton = (item) => {
    dispatch(setIsEdit(true));
    dispatch(setForm(qrInfos[item]));
    dispatch(setFromPage('account'));
    navigate('/customize/1');
  };
  const handleSwipe = (event) => {
    const index = event.activeIndex;
    // if (!qrInfos[qrLinks[index]]) {

    dispatch(fetchUserQRByIDwithAuth({ tokens, id: qrLinks[index] }));
    // dispatch(getQRQuery(qrLinks[index]));
    // }
    setSelectedQRIndex(index);
    dispatch(setOnViewQR(qrLinks[index]));
  };

  const generateQRWithImage = async (link, id) => {
    const qrCode = new QrCodeWithLogo({
      content: link,
      width: 380,
      image: document.getElementById(`qrimage${id}`),
      // logo: {
      //   src: 'https://avatars1.githubusercontent.com/u/28730619?s=460&v=4'
      // }
    });
    // eslint-disable-next-line
    const qrCode2 = new QrCodeWithLogo({
      content: link,
      width: 380,
      image: document.getElementById('qrimage'),
      // logo: {
      //   src: 'https://avatars1.githubusercontent.com/u/28730619?s=460&v=4'
      // }
    });

    return qrCode;
  };
  useEffect(() => {
    dispatch(fetchUserData(tokens));
  }, []);
  useEffect(() => {
    if (qrLinks?.length > 0) {
      setSelectedQRIndex(0);
      dispatch(setOnViewQR(qrLinks[0]));
      dispatch(fetchUserQRByIDwithAuth({ id: qrLinks[0], tokens }));
      // dispatch(fetchAuthUserQRByID({ tokens, id: qrLinks[0] }));
    }
  }, [qrLinks]);

  useEffect(() => {
    if (qrLinks && qrInfos) {
      const id = qrInfos[qrLinks[selectedQRIndex]]?.id;
      generateQRWithImage(`${window.location.host}/n/${id}`, id);
    }
  });

  return (
    <div className="account">
      {qrLinks?.length === 0 ? (
        <NoQRCard />
      ) : (
        <>
          <Global
            styles={{
              '.MuiDrawer-root > .MuiPaper-root': {
                height: `calc(50% - ${drawerBleeding}px)`,
                overflow: 'visible',
              },
              '.MuiSwipeableDrawer-modal': {
                position: 'relative',
              },
            }}
          />

          <div className={open ? 'carousel' : 'carousel hidden'}>
            <div className="carousel-content">
              <Swiper
                onSlideChange={handleSwipe}
                className="cardCarousel"
                effect="coverflow"
                grabCursor
                centeredSlides
                coverflowEffect={{
                  rotate: 0,
                  stretch: 0,
                  depth: 100,
                  modifier: 3,
                  slideShadows: true,
                }}
              >
                {qrLinks?.map((item) => (
                  <SwiperSlide key={item}>
                    <QRCard
                      qrInfo={qrInfos[item]}
                      loading={fetchUserLoading || loading}
                      idName={item}
                      handleEditButton={() => handleEditButton(item)}
                    />
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
          {!open && qrInfos && qrInfos[qrLinks[selectedQRIndex]].id !== '' && (
            <QRBox id={qrInfos[qrLinks[selectedQRIndex]].id} toggleDrawer={toggleDrawer} />
          )}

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
            ModalProps={{
              style: {
                position: 'relative',
              },
            }}
            hideBackdrop
            open={loading || open}
            onClose={toggleDrawer}
            onOpen={toggleDrawer}
            swipeAreaWidth={drawerBleeding}
            disableSwipeToOpen={false}
          >
            <QRDrawerContent
              handleDrawerClose={() => {
                setOpen(!open);
              }}
              qrInfo={qrInfos[qrLinks && qrLinks[selectedQRIndex]]}
              loading={loading || fetchUserLoading}
              // handleToggleDrawer={toggleDrawer}
              drawerState={open}
            />
          </SwipeableDrawer>
        </>
      )}
    </div>
  );
}

export default Account;
