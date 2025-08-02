import React, { useState } from 'react';
import {
  Alert,
  Container,
  Card,
  Box,
  TextField,
  Typography,
  InputLabel,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Paper,
  Switch,
  Backdrop,
  CircularProgress,
} from '@mui/material';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';
import { useFormik } from 'formik';
import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import * as Yup from 'yup';
import CustomizedButton from '../components/CustomizedButton';
import ColorSelectRoundButton from '../components/ColorSelectRoundButton';
import './CustomizeCardPage.css';
import ProgressBar from '../components/ProgressBar';
import { checkQRValid, resetForm, setForm, useDeleteQRMutation } from '../store/qr/slice';
import useTitle from '../components/useTitle';

function CustomizeCardPage() {
  useTitle('QR - Customizing your card');
  const isQRValid = useSelector((state) => state.qr.isQRByIDValid);
  const isEdit = useSelector((state) => state.qr.isEdit);
  const formValues = useSelector((state) => state.qr.form);
  const isQRByIDValidLoading = useSelector((state) => state.qr.isQRByIDValidLoading);
  const [timeoutId, setTimeoutId] = useState('');
  const [radioValue, setRadioValue] = useState('personal');
  const [activeColor, setActiveColor] = useState(formValues.cardColor || 'red');
  const [deleteQR] = useDeleteQRMutation();
  const [loading, setLoading] = useState(false);
  const [typeLoading, setTypeLoading] = useState(false);
  const colors = ['red', 'orange', 'yellow', 'green', 'blue', 'indigo', 'purple'];
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { pageNum } = useParams();
  const parsedPageNum = parseInt(pageNum, 10);
  const nextPage = `/customize/${parsedPageNum + 1}`;
  const [open, setOpen] = React.useState(false);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };
  const handleDeleteQR = () => {
    setOpen(false);
    setLoading(true);
    deleteQR(formValues.id);
    dispatch(resetForm());
    setTimeout(() => {
      setLoading(false);
      navigate('/account');
    }, 1500);
  };

  const formik = useFormik({
    initialValues: {
      cardName: formValues.id,
      cardType: formValues.type || radioValue,
      cardColor: formValues.cardColor || activeColor,
      isPublic: formValues.isPublic ?? true,
    },
    validationSchema: Yup.object({
      cardName: Yup.string()
        .matches(/^[a-zA-Z0-9.-_-]*$/, 'No special characters. Only ".", "-", or "_"')
        .matches(/^[\w\s-.-_]+$/, 'No special characters. Only ".", "-", or "_"')
        .min(5, 'card ID is too short')
        .max(21, 'card ID is too long')
        .test(
          'checkCardName',
          // eslint-disable-next-line no-template-curly-in-string
          '${path} is taken',
          (value) =>
            new Promise((res) => {
              // console.log('firing async validation');
              // dispatch(setIsQRByIDValid(value));
              setTypeLoading(true);
              if (isEdit) {
                res(true);
                return;
              }

              clearTimeout(timeoutId);
              const timeoutItem = setTimeout(() => {
                dispatch(checkQRValid(value));
                setTypeLoading(false);
              }, 1000);
              setTimeoutId(timeoutItem);

              res(true);
            })
        )
        .required(),
      cardType: Yup.string(),
      color: Yup.string(),
      isPublic: Yup.boolean(),
    }),
    onSubmit: (values) => {
      // eslint-disable-next-line no-use-before-define
      handleSubmit(values);
    },
  });
  const handleSubmit = (values) => {
    if (!isQRValid) {
      alert('Please choose a valid card ID');
      return;
    }
    dispatch(
      setForm({
        id: values.cardName,
        type: values.cardType,
        cardColor: values.cardColor,
        isPublic: values.isPublic,
      })
    );
    navigate(nextPage);
  };

  const handleRadioChange = (event) => {
    setRadioValue(event.target.value);
  };

  const handleClickColorSelect = (color) => {
    formik.setFieldValue('cardColor', color);
    setActiveColor(color);
  };
  return (
    <>
      <Backdrop sx={{ color: '#fff', zIndex: (theme) => theme.zIndex.drawer + 1 }} open={loading}>
        <CircularProgress color="inherit" />
      </Backdrop>
      <ProgressBar errors={formik.errors} pageNum={parsedPageNum} title="Customize your card" />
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
                required
                fullWidth
                id="cardName"
                label="Card ID"
                color="oppositePrimary"
                type="text"
                name="cardName"
                placeholder="your card's name"
                disabled={isEdit}
                // autoFocus
                InputLabelProps={{
                  shrink: true,
                }}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.cardName}
                error={!!formik.errors.cardName}
                helperText={formik.values.cardName !== '' && formik.errors.cardName}
              />
              {(typeLoading || isQRByIDValidLoading) && (
                <div>
                  <CircularProgress size="30px" color="success" />
                  &nbsp; Checking...
                </div>
              )}
              <Typography className="footlabel">
                Your card&apos;s link will be: <br /> https://worldmeetname.com/n/[card id]
              </Typography>
              {!isEdit && formik.errors.cardName !== '' && !isQRValid && formik.values.cardName !== '' && (
                <Alert severity="error">Card ID is taken</Alert>
              )}

              {typeof formik.errors.cardName === 'undefined' &&
                formik.values.cardName !== '' &&
                !isQRByIDValidLoading &&
                !typeLoading &&
                isQRValid && <Alert severity="success">Valid ID</Alert>}

              <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <Box>
                  <Box sx={{ mt: 2 }}>
                    <FormLabel color="oppositePrimary">privacy</FormLabel>
                    <Paper className="wrapper">
                      <Box className="visibleWrapper">
                        <Box className="textWrapper">Make your QR card public?</Box>
                        <Box>
                          <Switch
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            value={formik.values.isPublic}
                            id="isPublic"
                            name="isPublic"
                            checked={formik.values.isPublic}
                            color="success"
                          />
                        </Box>
                      </Box>
                    </Paper>
                  </Box>
                </Box>
              </Box>
              <Typography className="footlabel">
                {formik.values.isPublic ? 'Everyone can access your QR link' : 'No one can access your QR link'} <br />{' '}
                https://worldmeetname.com/n/{formik.values.cardName}
              </Typography>
              <FormControl sx={{ width: 1, mb: 2, mt: 2 }}>
                <FormLabel color="oppositePrimary" id="demo-controlled-radio-buttons-group">
                  card type*
                </FormLabel>
                <Card>
                  <RadioGroup
                    color="oppositePrimary"
                    aria-labelledby="demo-controlled-radio-buttons-group"
                    id="cardType"
                    name="cardType"
                    type="radio"
                    value={radioValue}
                    onChange={handleRadioChange}
                    className="container"
                    required
                    defaultValue="personal"
                  >
                    <FormControlLabel
                      sx={{ fontSize: '10px' }}
                      className="radioItem"
                      value="personal"
                      color="oppositePrimary"
                      checked={radioValue === 'personal'}
                      control={
                        <Radio color="oppositePrimary" onChange={() => formik.setFieldValue('cardType', 'personal')} />
                      }
                      label={<Typography className="label">Personal</Typography>}
                    />
                    <FormControlLabel
                      className="radioItem"
                      value="professional"
                      color="oppositePrimary"
                      checked={radioValue === 'professional'}
                      control={
                        <Radio
                          color="oppositePrimary"
                          onChange={() => formik.setFieldValue('cardType', 'professional')}
                        />
                      }
                      label={<Typography className="label">Professional</Typography>}
                    />
                  </RadioGroup>
                </Card>
              </FormControl>

              <InputLabel>color*</InputLabel>
              <Box sx={{ mt: 1, display: 'flex', justifyContent: 'space-between' }} id="cardColor" name="cardColor">
                {colors.map((color) => (
                  <ColorSelectRoundButton
                    key={color}
                    handleClickColorSelect={() => handleClickColorSelect(color)}
                    color={color}
                    activeColor={activeColor}
                  />
                ))}
              </Box>
            </Box>
            <Box>
              <CustomizedButton type="submit" color="primary" fullWidth variant="contained" sx={{ mt: 3, mb: 2 }}>
                Next
              </CustomizedButton>
            </Box>
            {isEdit && (
              <Box>
                <Button onClick={handleClickOpen} color="error" variant="outlined" fullWidth sx={{ mb: 2 }}>
                  Delete
                </Button>
              </Box>
            )}
          </Box>
        </Box>
        <Dialog
          open={open}
          onClose={handleClose}
          aria-labelledby="alert-dialog-title"
          aria-describedby="alert-dialog-description"
        >
          <DialogTitle id="alert-dialog-title">Delete QR </DialogTitle>
          <DialogContent>
            <DialogContentText id="alert-dialog-description">
              Are you sure you want to delete your QR(<b>{formValues.id}</b>)?
            </DialogContentText>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleClose} color="primary" variant="outlined">
              Cancel
            </Button>
            <Button onClick={handleDeleteQR} color="error" variant="outlined">
              Delete
            </Button>
          </DialogActions>
        </Dialog>
      </Container>
    </>
  );
}

export default CustomizeCardPage;
