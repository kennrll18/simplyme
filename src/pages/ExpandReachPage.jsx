import React, { useEffect, useRef, useState } from 'react';
import { Paper, Container, Box, Button, Backdrop, CircularProgress, Switch } from '@mui/material';
import { useFormik } from 'formik';
import { Buffer } from 'buffer';
import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import AddIcon from '@mui/icons-material/Add';
import CustomizedButton from '../components/CustomizedButton';
import ProgressBar from '../components/ProgressBar';
import './ExpandReachPage.css';

import FeaturedLinks from '../components/FeaturedLinks';
import SocialMedias from '../components/SocialMedias';
import FeaturedLinkDrawer from '../components/FeaturedLinkDrawer';
import { resetForm, setForm, useCreateQRMutation, useUpdateQRMutation } from '../store/qr/slice';

import SocialMediaDrawer from '../components/SocialMediaDrawer';
import useTitle from '../components/useTitle';

const base64toBlob = (base64String, contentType = '') => {
  const byteCharacters = Buffer.from(base64String.split(',')[1], 'base64'); // Decode base64 using Buffer
  const blob = new Blob([byteCharacters], { type: contentType }); // Create a Blob from Buffer
  return blob;
};

const MAX_FEATURED_LINKS = 3;
function ExpandReachPage() {
  useTitle('QR - Expanding your reach');
  const navigate = useNavigate();
  const { pageNum } = useParams();
  const formValues = useSelector((state) => state.qr.form);
  const isEdit = useSelector((state) => state.qr.isEdit);
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const parsedPageNum = parseInt(pageNum, 10);
  const [openFeaturedLink, setOpenFeaturedLink] = useState(false);
  const [selectedFeaturedLinkIndex, setSelectedFeaturedLinkIndex] = useState(0);
  const [openSocialMediaLink, setOpenSocialMediaLink] = useState(false);
  const [selectedSocialMediaIndex, setSelectedSocialMediaIndex] = useState(0);
  const [createQR, { data: dataCreate }] = useCreateQRMutation();
  const [updateQR, { data }] = useUpdateQRMutation();
  const defaultItem = {
    name: '',
    link: '',
    visible: false,
  };
  const socialMediasInitial = [
    { name: 'LinkedIn', link: '', visible: false, prefix: 'https://www.linkedin.com/in/' },
    { name: 'GitHub', link: '', visible: false, prefix: 'https://github.com/' },
    { name: 'Pinterest', link: '', visible: false, prefix: 'https://www.pinterest.com/' },
    { name: 'X', link: '', visible: false, prefix: 'https://twitter.com/' },
    { name: 'Youtube', link: '', visible: false, prefix: 'https://www.youtube.com/@' },
    { name: 'Instagram', link: '', visible: false, prefix: 'https://www.instagram.com/' },
    {
      name: 'TikTok',
      link: '',
      visible: false,
      prefix: 'https://www.tiktok.com/@',
    },
  ];
  const defaultItems = [defaultItem, defaultItem, defaultItem];
  const [featuredLinks, setFeaturedLinks] = useState(formValues.featuredLinks || defaultItems);
  const [socialMedias, setSocialMedias] = useState(formValues.socialMediaLinks || socialMediasInitial);
  const { socialMediasVisible, featuredLinksVisible } = formValues;
  const dragSocialMedia = useRef(0);
  const draggedOverSocialMedia = useRef(0);
  const dragFeaturedLink = useRef(0);
  const draggedOverFeaturedLink = useRef(0);

  const handleCleanup = () => {
    dispatch(resetForm());
    setTimeout(() => {
      setLoading(false);
      navigate('/account');
    }, 1000);
  };
  const handleSubmit = (values) => {
    setLoading(true);
    if (!isEdit) {
      createQR({
        ...formValues,
        featuredLinks: values.featuredLinks,
        featuredLinksVisible: values.featuredLinksVisible,
        socialMediasVisible: values.socialMediasVisible,
        socialMediaLinks: values.socialMediaLinks,
      });
    } else {
      updateQR({
        ...formValues,
        featuredLinks: [values.featuredLinks[0]],
        featuredLinksVisible: values.featuredLinksVisible,
        socialMediasVisible: values.socialMediasVisible,
        socialMediaLinks: values.socialMediaLinks,
      });
    }
  };
  useEffect(() => {
    let newData;
    if (!data && !dataCreate) {
      return;
    }
    if (data) {
      newData = data;
    }
    if (dataCreate) {
      newData = dataCreate;
    }
    const uploadToS3 = async (uploadUrl, file) => {
      if (!file) {
        return;
      }
      const uploadResponse = await fetch(uploadUrl, {
        method: 'PUT',
        body: file,
        headers: {
          'Content-Type': file.type,
        },
      });

      if (uploadResponse.ok) {
        console.log('File uploaded successfully!');
      }
    };
    if (newData.uploadsignedUrl) {
      const contentType = 'image/png';
      const blobPhoto = base64toBlob(formValues.photo, contentType);
      uploadToS3(newData.uploadsignedUrl, blobPhoto);
      handleCleanup();
    } else {
      handleCleanup();
    }
  }, [data, dataCreate]);

  // useEffect(() => {
  //   if (!dataCreate) {
  //     return;
  //   }
  //   const uploadToS3 = async (uploadUrl, file) => {
  //     const uploadResponse = await fetch(uploadUrl, {
  //       method: 'PUT',
  //       body: file,
  //       headers: {
  //         'Content-Type': file.type,
  //       },
  //     });

  //     if (uploadResponse.ok) {
  //       console.log('File uploaded successfully!');
  //     }
  //   };
  //   if (data.uploadsignedUrl) {
  //     const contentType = 'image/png';
  //     const blobPhoto = base64toBlob(formValues.photo, contentType);
  //     uploadToS3(data.uploadsignedUrl, blobPhoto);
  //     dispatch(setForm({}));
  //     navigate('/profile');
  //   } else {
  //     dispatch(setForm({}));
  //     navigate('/profile');
  //   }
  // }, [dataCreate]);
  const formik = useFormik({
    initialValues: {
      socialMediaLinks: socialMedias,
      featuredLinks,
      socialMediasVisible: socialMediasVisible ?? true,
      featuredLinksVisible: featuredLinksVisible ?? true,
    },
    onSubmit: (values) => {
      handleSubmit(values);
    },
  });
  function handleSort() {
    const featuredLinksClone = [...featuredLinks];
    const temp = featuredLinksClone[dragFeaturedLink.current];
    featuredLinksClone[dragFeaturedLink.current] = featuredLinksClone[draggedOverFeaturedLink.current];
    featuredLinksClone[draggedOverFeaturedLink.current] = temp;
    formik.setFieldValue('featuredLinks', featuredLinksClone);
    setFeaturedLinks(featuredLinksClone);
  }
  function handleSortSocials() {
    const socialMediasClone = [...socialMedias];
    const temp = socialMediasClone[dragSocialMedia.current];
    socialMediasClone[dragSocialMedia.current] = socialMediasClone[draggedOverSocialMedia.current];
    socialMediasClone[draggedOverSocialMedia.current] = temp;
    formik.setFieldValue('socialMediaLinks', socialMediasClone);
    setSocialMedias(socialMediasClone);
  }

  const handleSave = (values) => {
    const links = JSON.parse(JSON.stringify(featuredLinks));
    if (typeof selectedFeaturedLinkIndex !== 'number') {
      links.push(values);
    } else {
      links[selectedFeaturedLinkIndex] = values;
    }

    setFeaturedLinks(links);
    setOpenFeaturedLink(false);
    formik.setFieldValue('featuredLinks', links);
    dispatch(setForm({ featuredLinks: links }));
  };

  const handleDelete = () => {
    const links = JSON.parse(JSON.stringify(featuredLinks));
    links.splice(selectedFeaturedLinkIndex, 1);
    // delete links[selectedFeaturedLinkIndex];
    setFeaturedLinks(links);
    setOpenFeaturedLink(false);
    formik.setFieldValue('featuredLinks', links);
    dispatch(setForm({ featuredLinks: links }));
  };
  const handleSaveSocialMedia = (values) => {
    const links = JSON.parse(JSON.stringify(socialMedias));
    links[selectedSocialMediaIndex] = values;
    setSocialMedias(links);
    setOpenSocialMediaLink(false);
    formik.setFieldValue('socialMediaLinks', links);
    dispatch(setForm({ socialMediaLinks: links }));
  };
  const handleFeaturedLinks = (index) => {
    setSelectedFeaturedLinkIndex(index);
    setOpenFeaturedLink(true);
  };
  const handleAddFeaturedLinks = () => {
    setSelectedFeaturedLinkIndex(null);
    setOpenFeaturedLink(true);
  };
  const handleSocialMediaClick = (index) => {
    setSelectedSocialMediaIndex(index);
    setOpenSocialMediaLink(true);
  };

  return (
    <>
      <Backdrop sx={{ color: '#fff', zIndex: (theme) => theme.zIndex.drawer + 1 }} open={loading}>
        <CircularProgress color="inherit" />
      </Backdrop>
      <ProgressBar title="Expand Reach" errors={formik.errors} pageNum={parsedPageNum} />
      <Container className="expandReachPage" component="main" maxWidth="xs">
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            textAlign: 'left',
            // height: '100%',
          }}
        >
          <Box
            component="form"
            onSubmit={formik.handleSubmit}
            noValidate
            sx={{
              mt: 1,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              height: '100%',
            }}
          >
            <Box sx={{ mt: 2 }}>
              <Box className="title">
                Featured links{' '}
                <Switch
                  sx={{ float: 'right', mt: '-7px' }}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.featuredLinksVisible}
                  id="featuredLinksVisible"
                  name="featuredLinksVisible"
                  checked={formik.values.featuredLinksVisible}
                  color="success"
                />
              </Box>

              <Paper className="wrapperLinks">
                <FeaturedLinks
                  featuredLinks={featuredLinks}
                  handleClick={handleFeaturedLinks}
                  // eslint-disable-next-line react/jsx-no-bind
                  handleSort={handleSort}
                  dragFeaturedLink={dragFeaturedLink}
                  draggedOverFeaturedLink={draggedOverFeaturedLink}
                />
                {featuredLinks.length < MAX_FEATURED_LINKS && (
                  <Button
                    sx={{ mt: 2 }}
                    variant="contained"
                    fullWidth
                    color="primary"
                    startIcon={<AddIcon />} // Adds the icon to the left of the text
                    onClick={handleAddFeaturedLinks}
                  >
                    Add a Link
                  </Button>
                )}
              </Paper>
            </Box>
            <Box sx={{ mt: 2 }}>
              <Box className="title">
                Social media
                <Switch
                  sx={{ float: 'right', mt: '-7px' }}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.socialMediasVisible}
                  id="socialMediasVisible"
                  name="socialMediasVisible"
                  checked={formik.values.socialMediasVisible}
                  color="success"
                />
              </Box>
              <Paper className="wrapperLinks">
                <SocialMedias
                  socialLinks={socialMedias}
                  handleClick={handleSocialMediaClick}
                  // eslint-disable-next-line react/jsx-no-bind
                  handleSort={handleSortSocials}
                  dragSocialMedia={dragSocialMedia}
                  draggedOverSocialMedia={draggedOverSocialMedia}
                />
              </Paper>
            </Box>
            <Box>
              <CustomizedButton type="submit" color="primary" fullWidth variant="contained" sx={{ mt: 3, mb: 2 }}>
                {isEdit ? 'Save' : 'Finish'}
              </CustomizedButton>
            </Box>
          </Box>
        </Box>
        <FeaturedLinkDrawer
          isOpen={openFeaturedLink}
          item={featuredLinks[selectedFeaturedLinkIndex]}
          handleOpen={() => setOpenFeaturedLink(true)}
          handleClose={() => setOpenFeaturedLink(false)}
          handleSave={handleSave}
          handleDelete={handleDelete}
        />
        <SocialMediaDrawer
          isOpen={openSocialMediaLink}
          item={socialMedias[selectedSocialMediaIndex]}
          handleOpen={() => setOpenSocialMediaLink(true)}
          handleClose={() => setOpenSocialMediaLink(false)}
          handleSave={handleSaveSocialMedia}
        />
      </Container>
    </>
  );
}

export default ExpandReachPage;
