import React, { useState } from 'react';
import { TextField, Button, Box, Typography, Container } from '@mui/material';
import { KeyboardArrowLeft } from '@mui/icons-material';
import ReCAPTCHA from 'react-google-recaptcha';
import Header from '../components/Header';
import { API_URL } from '../config/settings.js';

function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [captchaValue, setCaptchaValue] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!captchaValue) {
      alert('Please verify the reCAPTCHA');
      return;
    }
    try {
      const response = await fetch(`${API_URL}/o/contact/message`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          captcha: captchaValue,
        }),
      });
      if (!response.ok) {
        const body = await response.json();
        throw new Error(body.message);
      }
      const data = await response.json();
      console.log('Response:', data);
      setSubmitted(true);
    } catch (err) {
      console.error('Error submitting form:', err.message);
      setError(`Failed to send message. ${err.message}`);
    }
  };

  return (
    <Container component="main" maxWidth="xs">
      <Header icon={<KeyboardArrowLeft color="primary" />} title="Contact Us" />
      <Box sx={{ background: 'white', maxWidth: 400, mx: 'auto', p: 3, boxShadow: 3, borderRadius: 2 }}>
        <Typography variant="h5" mb={2}>
          How can we help?
        </Typography>
        {submitted ? (
          <Typography variant="h6" color="success.main">
            Thank you for contacting us!
          </Typography>
        ) : (
          <form onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label="Name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              margin="normal"
              required
            />
            <TextField
              fullWidth
              label="Email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              margin="normal"
              required
            />
            <TextField
              fullWidth
              label="Message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              margin="normal"
              multiline
              rows={4}
              required
            />
            <Box mt={2} display="flex" justifyContent="center">
              <ReCAPTCHA sitekey="6Leybf0qAAAAAHDjFexzERSkEXskmkhUhr4UPVdv" onChange={setCaptchaValue} />
            </Box>
            {error && (
              <Typography color="error" mt={1}>
                {error}
              </Typography>
            )}
            <Button fullWidth variant="contained" color="primary" type="submit" sx={{ mt: 2 }}>
              Submit
            </Button>
          </form>
        )}
      </Box>
    </Container>
  );
}

export default ContactPage;
