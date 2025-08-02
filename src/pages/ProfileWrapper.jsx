import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchQRByID } from '../store/qr/slice.js';
import ProfileView from './ProfileView';

function ProfileWrapper() {
  const qrInfo = useSelector((state) => state.qr.qr);
  const loading = useSelector((state) => state.qr.qrLoading);
  const isLoaded = useSelector((state) => state.qr.qrLoaded);
  const userInfo = useSelector((state) => (state.qr.qr ? state.qr.qr.user : {}));

  const { userId } = useParams();
  // TODO: useGetQRQUERY
  // const { data } = useGetQRQuery(userId);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(fetchQRByID(userId));
    document.title = `World meet ${userId}`;
  }, []);
  useEffect(() => {
    if (qrInfo.id === '' && isLoaded) {
      navigate('/404');
    }
  }, [qrInfo, isLoaded]);
  return (
    <>
      {/* <Header icon={<KeyboardArrowLeft />} title="" /> */}
      <ProfileView loading={loading} qrInfo={qrInfo} userInfo={userInfo} />
    </>
  );
}

export default ProfileWrapper;
