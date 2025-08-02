import React, { useState } from 'react';
import { Container, Box, TextField } from '@mui/material';
import { useFormik } from 'formik';
import { useNavigate, useParams } from 'react-router-dom';
import * as Yup from 'yup';
import { useDispatch, useSelector } from 'react-redux';
import CustomizedButton from '../components/CustomizedButton';
import ProgressBar from '../components/ProgressBar';
import MinHeightTextarea from '../components/MinHeightTextarea';
import './GetStartedPage.css';
import { setForm } from '../store/qr/slice';
import AvatarField from '../components/AvatarField';
import useTitle from '../components/useTitle';

function GetStartedPage() {
  useTitle('QR - Get Started');
  const navigate = useNavigate();
  const { pageNum } = useParams();
  const parsedPageNum = parseInt(pageNum, 10);

  const nextPage = `/customize/${parsedPageNum + 1}`;
  const formValues = useSelector((state) => state.qr.form);
  const [img, setImg] = useState(formValues.avatar);

  const dispatch = useDispatch();
  const handleSubmit = (values) => {
    dispatch(
      setForm({
        description: values.bio,
        displayName: values.displayName,
        subtext1: values.subtext1,
        subtext2: values.subtext2,
        photo: img,
        avatar: img,
      })
    );
    navigate(nextPage);
  };

  const formik = useFormik({
    initialValues: {
      displayName: formValues.displayName || '',
      bio: formValues.description || '',
      subtext1: formValues.subtext1 || '',
      subtext2: formValues.subtext2 || '',
      photo: formValues.avatar,
    },
    validationSchema: Yup.object({
      displayName: Yup.string().required(),
      bio: Yup.string(),
      subtext1: Yup.string(),
      subtext2: Yup.string(),
    }),
    onSubmit: (values) => {
      handleSubmit(values);
    },
  });

  return (
    <>
      <ProgressBar title="Get Started" errors={formik.errors} pageNum={parsedPageNum} />
      <Container className="getStartedPage" component="main" maxWidth="xs">
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            textAlign: 'left',
            height: '100%',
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
              // height: '100%',
            }}
          >
            <Box>
              <AvatarField setPhoto={setImg} photo={img} />
              <TextField
                margin="normal"
                required
                fullWidth
                id="displayName"
                type="text"
                label="Display name"
                name="displayName"
                placeholder="Name"
                color="oppositePrimary"
                // autoFocus
                InputLabelProps={{
                  shrink: true,
                }}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.displayName}
                error={!!formik.errors.displayName}
                helperText={formik.values.displayName !== '' && formik.errors.string}
              />
              <Box className="bioWrapper">
                <Box className="bioLabel">
                  <div className="box" />
                  <div className="text">Bio</div>
                </Box>

                <MinHeightTextarea
                  margin="normal"
                  fullWidth
                  id="bio"
                  label="bio"
                  name="bio"
                  placeholder="Tell us something about yourself"
                  onChange={formik.handleChange}
                  value={formik.values.bio}
                  error={!!formik.errors.bio}
                  helperText={formik.values.bio !== '' && formik.errors.string}
                />
              </Box>
              <TextField
                margin="normal"
                fullWidth
                id="subtext1"
                label="Subtext 1"
                type="text"
                color="oppositePrimary"
                name="subtext1"
                placeholder="Your text here"
                // autoFocus
                InputLabelProps={{
                  shrink: true,
                }}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.subtext1}
                error={!!formik.errors.subtext1}
                helperText={formik.values.subtext1 !== '' && formik.errors.string}
              />
              <TextField
                margin="normal"
                fullWidth
                id="subtext2"
                label="Subtext 2"
                type="text"
                name="subtext2"
                color="oppositePrimary"
                placeholder="Your text here"
                // autoFocus
                InputLabelProps={{
                  shrink: true,
                }}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.subtext2}
                error={!!formik.errors.subtext2}
                helperText={formik.values.subtext2 !== '' && formik.errors.string}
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

export default GetStartedPage;
