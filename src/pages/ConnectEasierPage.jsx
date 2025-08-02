import React from 'react';
import { Paper, Switch, Container, Box, TextField, FormLabel } from '@mui/material';
import { useFormik } from 'formik';
import { useNavigate, useParams } from 'react-router-dom';
import * as Yup from 'yup';
import { useDispatch, useSelector } from 'react-redux';
import MuiPhoneNumber from 'mui-phone-number';
import CustomizedButton from '../components/CustomizedButton';
import ProgressBar from '../components/ProgressBar';
import './ConnectEasierPage.css';
import { setForm } from '../store/qr/slice';
import useTitle from '../components/useTitle';

function ConnectEasierPage() {
  useTitle('QR - Connecting');
  const navigate = useNavigate();
  const { pageNum } = useParams();
  const parsedPageNum = parseInt(pageNum, 10);
  const nextPage = `/customize/${parsedPageNum + 1}`;
  const formValues = useSelector((state) => state.qr.form);
  const dispatch = useDispatch();

  const handleSubmit = (values) => {
    dispatch(
      setForm({
        email: {
          email: values.email,
          visible: values.emailVisible,
        },
        phone: {
          phone: values.phone,
          visible: values.phoneVisible,
        },
        website: {
          website: values.website,
          name: values.websiteName,
          visible: values.websiteVisible,
        },
      })
    );
    navigate(nextPage);
  };

  const formik = useFormik({
    initialValues: {
      email: (formValues.email && formValues.email.email) || '',
      emailVisible: formValues.email?.visible ?? true,
      phone: (formValues.phone && formValues.phone.phone) || '',
      phoneVisible: formValues.phone?.visible ?? true,
      website: (formValues.website && formValues.website.website) || '',
      websiteVisible: formValues.website?.visible ?? true,
      websiteName: (formValues.website && formValues.website.name) || '',
    },
    validationSchema: Yup.object({
      email: Yup.string().email('Invalid email address'),
      emailVisible: Yup.boolean(),
      phone: Yup.string(),
      phoneVisible: Yup.boolean(),
      website: Yup.string().url('Not a valid URL'),
      websiteVisible: Yup.boolean(),
      websiteName: Yup.string(),
    }),
    onSubmit: (values) => {
      handleSubmit(values);
    },
  });

  return (
    <>
      <ProgressBar title="Connect easier" errors={formik.errors} pageNum={parsedPageNum} />
      <Container className="connectEasierPage" component="main" maxWidth="xs">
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
              mt: 2,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              height: '100%',
            }}
          >
            <Box fontSize="12px">
              You have control over what information is visible on your page. You can always choose to hide any of the
              following details.
            </Box>
            <Box sx={{ mt: 2 }}>
              <FormLabel color="oppositePrimary">email</FormLabel>
              <Paper className="wrapper">
                <Box className="visibleWrapper">
                  <Box className="textWrapper">Show your email</Box>
                  <Box>
                    <Switch
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      // value={formik.values.emailVisible}
                      id="emailVisible"
                      name="emailVisible"
                      checked={formik.values.emailVisible}
                      color="success"
                    />
                  </Box>
                </Box>
                <Box className="fieldWrapper">
                  <TextField
                    fullWidth
                    id="email"
                    name="email"
                    placeholder="email"
                    autoComplete="email"
                    sx={{
                      '& fieldset': { border: 'none' },
                    }}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    value={formik.values.email}
                    error={!!formik.errors.email}
                    helperText={formik.values.email !== '' && formik.errors.email}
                  />
                </Box>
              </Paper>
            </Box>
            <Box sx={{ mt: 2 }}>
              <FormLabel color="oppositePrimary">phone</FormLabel>
              <Paper className="wrapper">
                <Box className="visibleWrapper">
                  <Box className="textWrapper">Show your phone</Box>
                  <Box>
                    <Switch
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      value={formik.values.phoneVisible}
                      id="phoneVisible"
                      name="phoneVisible"
                      checked={formik.values.phoneVisible}
                      color="success"
                    />
                  </Box>
                </Box>
                <Box className="fieldWrapper phone" sx={{ pt: '10px', pb: '10px' }}>
                  <MuiPhoneNumber
                    onChange={(value) => {
                      formik.setFieldValue('phone', value);
                    }}
                    onBlur={formik.handleBlur}
                    id="phone"
                    name="phone"
                    value={formik.values.phone}
                    disableAreaCodes
                    defaultCountry="us"
                  />
                </Box>
              </Paper>
            </Box>

            <Box sx={{ mt: 2 }}>
              <FormLabel color="oppositePrimary">website</FormLabel>
              <Paper className="wrapper">
                <Box className="visibleWrapper">
                  <Box className="textWrapper">Show your website</Box>
                  <Box>
                    <Switch
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      id="websiteVisible"
                      name="websiteVisible"
                      checked={Boolean(formik.values.websiteVisible)}
                      color="success"
                    />
                  </Box>
                </Box>
                <Box className="visibleWrapper">
                  <TextField
                    fullWidth
                    id="websiteName"
                    name="websiteName"
                    placeholder="Name"
                    autoComplete="Name"
                    sx={{
                      '& fieldset': { border: 'none' },
                    }}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    value={formik.values.websiteName}
                    error={!!formik.errors.websiteName}
                    helperText={formik.values.websiteName !== '' && formik.errors.websiteName}
                  />
                </Box>
                <Box className="fieldWrapper">
                  <TextField
                    fullWidth
                    id="website"
                    name="website"
                    placeholder="website"
                    autoComplete="website"
                    sx={{
                      '& fieldset': { border: 'none' },
                    }}
                    onChange={(e) => {
                      const input = e.target.value;
                      const prefix = 'https://';
                      e.target.value = prefix + input.substring(prefix.length);
                      formik.setFieldValue('website', e.target.value);
                    }}
                    onBlur={formik.handleBlur}
                    value={formik.values.website}
                    error={!!formik.errors.website}
                    helperText={formik.values.website !== '' && formik.errors.website}
                  />
                </Box>
              </Paper>
            </Box>
            <Box>
              <CustomizedButton type="submit" color="primary" fullWidth variant="contained" sx={{ mt: 3, mb: 2 }}>
                Next
              </CustomizedButton>
            </Box>
          </Box>
        </Box>
      </Container>
    </>
  );
}

export default ConnectEasierPage;
