import React from 'react';
import { Container, Box, TextField } from '@mui/material';
import { useFormik } from 'formik';
import { useNavigate, useParams } from 'react-router-dom';
import { CognitoUserAttribute } from 'amazon-cognito-identity-js';
import { useDispatch, useSelector } from 'react-redux';
import * as Yup from 'yup';
import CustomizedButton from '../components/CustomizedButton';
import './CustomizeCardPage.css';
import ProgressBar from '../components/ProgressBar';
import { setForm } from '../store/qr/slice';
import { userPool } from '../config/settings';
import useTitle from '../components/useTitle';

function StartWithNamePage() {
  useTitle('QR - Profile Name');
  const formValues = useSelector((state) => state.qr.form);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { pageNum } = useParams();
  const parsedPageNum = parseInt(pageNum, 10);
  const nextPage = `/customize/${parsedPageNum + 1}`;

  const handleUpdateUser = (name) => {
    const user = userPool.getCurrentUser();
    // eslint-disable-next-line
    user.getSession((err, session) => {
      if (err) {
        console.error('Session error:', err);
        return;
      }

      const attributes = [new CognitoUserAttribute({ Name: 'name', Value: name })];
      // TODO: check if name is different
      // eslint-disable-next-line
      user.updateAttributes(attributes, (err, result) => {
        if (err) {
          console.error('Error updating attributes:', err);
        } else {
          console.log('Update successful:', result);
        }
      });
    });
  };

  const handleSubmit = (values) => {
    dispatch(
      setForm({
        profileName: values.profileName,
      })
    );
    handleUpdateUser(values.profileName);
    navigate(nextPage);
  };

  const formik = useFormik({
    initialValues: {
      profileName: formValues.profileName,
    },
    validationSchema: Yup.object({
      profileName: Yup.string().required(),
    }),
    onSubmit: (values) => {
      handleSubmit(values);
    },
  });

  return (
    <>
      <ProgressBar errors={formik.errors} pageNum={parsedPageNum} title="Start with your name" />
      <Container className="customizeCardPage" component="main" maxWidth="xs">
        <Box
          sx={{
            mt: 2,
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
            <Box>
              <TextField
                margin="normal"
                fullWidth
                id="profileName"
                label="Profile Name"
                type="text"
                name="profileName"
                color="oppositePrimary"
                placeholder="Name"
                autoFocus
                InputLabelProps={{
                  shrink: true,
                }}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.profileName}
                error={!!formik.errors.profileName}
                helperText={formik.values.profileName !== '' && formik.errors.string}
              />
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

export default StartWithNamePage;
