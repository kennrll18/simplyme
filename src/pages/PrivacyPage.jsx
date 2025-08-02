import React from 'react';
import { Container, Typography, Box } from '@mui/material';
import { Link } from 'react-router-dom';

function PrivacyPolicy() {
  return (
    <Container maxWidth="md">
      <Box py={6} sx={{ textAlign: 'left' }}>
        <Typography variant="h4" gutterBottom>
          Privacy Policy
        </Typography>

        <Typography paragraph>
          At worldmeetname.com, your privacy matters. This Privacy Policy outlines what information we collect, how we
          use it, and the choices you have.
        </Typography>

        <Typography variant="h6" gutterBottom>
          Information We Collect
        </Typography>
        <Typography paragraph>
          We collect information you choose to share—like your name, contact info, resume, links, and social
          profiles—when you create your digital business card.
        </Typography>

        <Typography variant="h6" gutterBottom>
          How We Use Your Info
        </Typography>
        <Typography paragraph>
          We use your data to display your digital card as you designed it, help you share it with others (like via QR
          code), and improve your overall experience.
        </Typography>

        <Typography variant="h6" gutterBottom>
          Who Can See Your Info
        </Typography>
        <Typography paragraph>
          You control what’s visible. Only the info you choose to make public will be shown on your card.
        </Typography>

        <Typography variant="h6" gutterBottom>
          Cookies & Analytics
        </Typography>
        <Typography paragraph>
          We might use cookies or analytics tools to understand how the site is used and make it better. Nothing
          creepy—just the basics.
        </Typography>

        <Typography variant="h6" gutterBottom>
          Data Security
        </Typography>
        <Typography paragraph>
          We take security seriously and do our best to keep your data safe using industry best practices.
        </Typography>

        <Typography variant="h6" gutterBottom>
          Changes to This Policy
        </Typography>
        <Typography paragraph>
          We might tweak this policy from time to time. If we do, we’ll update it here so you’re always in the loop.
        </Typography>

        <Typography variant="h6" gutterBottom>
          Contact Us
        </Typography>
        <Typography paragraph>
          Got questions? Go to our{' '}
          <Link sx={{ color: '#646cff !important' }} href="/contactus" alt="contact us">
            Contact Us
          </Link>{' '}
          page.
        </Typography>
      </Box>
    </Container>
  );
}

export default PrivacyPolicy;
