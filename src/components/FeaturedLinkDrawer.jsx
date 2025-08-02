import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { useFormik } from 'formik';
import QrCodeWithLogo from 'qrcode-with-logos';
import * as Yup from 'yup';
import { Switch, Paper, Typography, Grid, TextField, Button, Container, Box, SwipeableDrawer } from '@mui/material';
import { KeyboardArrowLeft } from '@mui/icons-material';
import Puller from './Puller';
import './FeaturedLinkDrawer.css';

function FeaturedLinkDrawer({ item, isOpen, handleOpen, handleClose, handleSave, handleDelete }) {
  const [hideText, setHideText] = useState(false);
  const handleSubmit = (values) => {
    handleSave(values);
  };

  const formik = useFormik({
    initialValues: {
      name: item.name,
      link: item.link,
      visible: item.visible ?? true,
    },
    validationSchema: Yup.object({
      name: Yup.string().required('Required'),
      link: Yup.string().url('Not a valid URL').required('Required'),
      visible: Yup.boolean(),
    }),
    onSubmit: (values) => {
      handleSubmit(values);
    },
  });
  const generateQRWithImage = async () => {
    if (formik.values.link === '') {
      return {};
    }
    if (!formik.values.link) {
      return {};
    }
    const qrCode = new QrCodeWithLogo({
      content: formik.values.link,
      width: 380,
      image: document.getElementById('featuredLinkQR'),
      // logo: {
      //   src: 'https://avatars1.githubusercontent.com/u/28730619?s=460&v=4'
      // }
    });
    setHideText(true);
    return qrCode;
  };
  useEffect(() => {
    setHideText(false);
    formik.setFieldValue('name', item.name);
    formik.setFieldValue('link', item.link);
    formik.setFieldValue('visible', item.visible ?? true);
    if (item.link !== '') {
      setTimeout(() => {
        generateQRWithImage();
      }, 0);
    }
  }, [isOpen]);
  return (
    <SwipeableDrawer
      anchor="bottom"
      style={{
        zIndex: 0,
        background: 'rgb(243 242 242)',
      }}
      PaperProps={{
        style: {
          minHeight: 'calc(100% - 10px)',
          borderTopLeftRadius: '20px',
          borderTopRightRadius: '20px',
          maxWidth: '700px',
          margin: '0 auto',
        },
      }}
      hideBackdrop
      open={isOpen}
      onClose={handleClose}
      onOpen={handleOpen}
      disableSwipeToOpen={false}
      ModalProps={{
        keepMounted: false,
      }}
    >
      <Puller onClick={handleClose} />

      <Container>
        <Box className="featuredLinkHeader">
          <Button color="secondary" size="small" onClick={handleClose}>
            <KeyboardArrowLeft />
            Back
          </Button>
          <Box className="headerText">Featured Link</Box>
        </Box>
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            textAlign: 'left',
          }}
        >
          <Box component="form" onSubmit={formik.handleSubmit} noValidate sx={{ mt: 1 }}>
            <TextField
              margin="normal"
              required
              fullWidth
              id="name"
              label="Name"
              name="name"
              InputLabelProps={{
                shrink: true,
              }}
              placeholder="your link's name"
              autoComplete="featured link name"
              color="oppositePrimary"
              // autoFocus
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.name}
              error={!!formik.errors.name}
              helperText={formik.values.name !== '' && formik.errors.name}
            />
            <Grid container>
              <Grid item xs={7}>
                <TextField
                  margin="normal"
                  required
                  fullWidth
                  name="link"
                  label="Link"
                  InputLabelProps={{
                    shrink: true,
                  }}
                  placeholder="your link's URL"
                  color="oppositePrimary"
                  type="text"
                  id="link"
                  onChange={(e) => {
                    const input = e.target.value;
                    const prefix = 'https://';
                    e.target.value = prefix + input.substring(prefix.length);
                    formik.setFieldValue('link', e.target.value);
                  }}
                  onBlur={formik.handleBlur}
                  value={formik.values.link}
                  error={formik.values.link !== '' && formik.values.link !== '' && !!formik.errors.password}
                  helperText={formik.errors.link}
                />
              </Grid>
              <Grid item xs={5} pl="10px">
                <Button
                  sx={{ height: '56px', mt: '15px' }}
                  disabled={!!formik.errors.link}
                  fullWidth
                  color="secondary"
                  variant="contained"
                  onClick={generateQRWithImage}
                >
                  Generate QR
                </Button>
              </Grid>
            </Grid>
            <Box textAlign="center" mb={2}>
              <Typography color="secondary" fontSize="10px">
                A new QR code is generated whenever the link is updated.
              </Typography>
            </Box>
            <Paper className={hideText ? 'qrBox show' : 'qrBox'}>
              <img className={hideText ? '' : 'hidden'} id="featuredLinkQR" height="350" alt="link qr" />
              {!hideText && (
                <Box>
                  <Box>No QR Code available</Box>
                  <Box>Please enter a link and tap on </Box>
                  <Box>Generate QR above</Box>
                </Box>
              )}
            </Paper>
            <Paper className="showLinkWrapper">
              <Box className="text">Show this link</Box>
              <Box className="switch">
                <Switch
                  color="success"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.visible}
                  id="visible"
                  name="visible"
                  checked={formik.values.visible}
                />
              </Box>
            </Paper>
            <Button type="delete" onClick={handleDelete} color="danger" fullWidth variant="contained" sx={{ mt: 3 }}>
              Delete
            </Button>
            <Button
              disabled={Object.keys(formik.errors) > 0}
              type="submit"
              fullWidth
              color="secondary"
              variant="contained"
              sx={{ mt: 2, mb: 2 }}
            >
              Save Link
            </Button>
          </Box>
        </Box>
      </Container>
    </SwipeableDrawer>
  );
}

FeaturedLinkDrawer.propTypes = {
  item: PropTypes.shape({
    link: PropTypes.string,
    name: PropTypes.string,
    visible: PropTypes.bool,
  }),
  isOpen: PropTypes.bool,
  handleOpen: PropTypes.func,
  handleClose: PropTypes.func,
  handleSave: PropTypes.func,
  handleDelete: PropTypes.func,
};
FeaturedLinkDrawer.defaultProps = {
  item: {},
  isOpen: false,
  handleOpen: () => {},
  handleClose: () => {},
  handleSave: () => {},
  handleDelete: () => {},
};

export default FeaturedLinkDrawer;
