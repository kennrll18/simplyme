import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Typography, Button, Container, Grid, Paper, Link } from '@mui/material';

export default function LandingPage() {
  const navigate = useNavigate();
  const handleGetYourCardButton = () => {
    navigate('/signup');
  };
  return (
    <Box sx={{ bgcolor: 'linear-gradient(to bottom right, #f1f5f9, #ffffff)', minHeight: '100vh' }}>
      {/* Hero Section */}
      <Box
        sx={{
          py: 10,
          px: 3,
          background: 'linear-gradient(to bottom right, #f1f5f9, #ffffff)',
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={7} textAlign={{ xs: 'center' }}>
              <Typography variant="h3" fontWeight="bold" gutterBottom>
                Your Digital Identity, Reinvented
              </Typography>
              <Typography variant="h6" color="text.secondary" mb={4}>
                Share your contact info, socials, and more in a single tap with World Meet Name. &nbsp;{' '}
                <Link
                  sx={{ color: '#646cff !important' }}
                  href="https://worldmeetname.com/n/john.doe"
                  alt="john doe example"
                >
                  See example
                </Link>
              </Typography>

              <Button variant="contained" color="blue" size="large" onClick={handleGetYourCardButton}>
                Get Your Card
              </Button>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box
                component="img"
                src="/assets/img/sample.png"
                alt="Digital Business Card"
                sx={{
                  height: '500px',
                  borderRadius: 4,
                  boxShadow: 3,
                  mx: 'auto',
                  display: 'block',
                }}
              />
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Features Section */}
      <Box sx={{ py: 10, px: 3, bgcolor: '#f9fafb' }}>
        <Container maxWidth="lg">
          <Typography variant="h4" align="center" fontWeight="bold" gutterBottom>
            Why Choose World Meet Name?
          </Typography>
          <Grid container spacing={4} mt={4}>
            {[
              { title: 'One-Tap Sharing', desc: 'Instantly share info via QR — no app needed.' },
              { title: 'Fully Customizable', desc: 'Choose layout, colors, and links to match your brand.' },
              { title: 'Eco-Friendly', desc: 'Go paperless — one smart card is all you need.' },
            ].map((feature) => (
              <Grid item xs={12} md={4} key={feature.title}>
                <Paper elevation={3} sx={{ p: 3, textAlign: 'center' }}>
                  <Typography variant="h6" fontWeight="bold" gutterBottom>
                    {feature.title}
                  </Typography>
                  <Typography>{feature.desc}</Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* How It Works Section */}
      <Box sx={{ py: 10, px: 3 }}>
        <Container maxWidth="md">
          <Typography variant="h4" align="center" fontWeight="bold" gutterBottom>
            How It Works
          </Typography>
          <Grid container spacing={4} mt={2}>
            {['Create Your Profile', 'Customize Your Card', 'Share With a Tap'].map((step, i) => (
              <Grid item xs={12} md={4} key={step} textAlign="center">
                <Typography variant="h3" color="primary" fontWeight="bold">
                  {i + 1}
                </Typography>
                <Typography fontWeight="bold" mt={1}>
                  {step}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {i === 0 && 'Add your name, socials, and contact info.'}
                  {i === 1 && 'Design your card your way.'}
                  {i === 2 && 'Share digitally with ease.'}
                </Typography>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Testimonials */}
      <Box sx={{ py: 10, px: 3, bgcolor: '#f1f5f9' }}>
        <Container maxWidth="md">
          <Typography variant="h4" align="center" fontWeight="bold" gutterBottom>
            What People Are Saying
          </Typography>
          {[
            'So sleek and easy to use — people are always impressed!',
            'No more printing business cards. This is the future.',
            'Takes 2 minutes to set up and works like magic.',
          ].map((quote) => (
            <Typography key={quote} variant="body1" align="center" fontStyle="italic" my={2} color="text.secondary">
              “{quote}”
            </Typography>
          ))}
        </Container>
      </Box>

      {/* Call to Action */}
      <Box sx={{ py: 10, bgcolor: 'primary.main', color: 'white', textAlign: 'center' }}>
        <Container maxWidth="md">
          <Typography variant="h4" fontWeight="bold" gutterBottom>
            Ready to Share Smarter?
          </Typography>
          <Typography variant="h6" mb={4}>
            Join thousands who’ve upgraded to the digital card experience.
          </Typography>
          <Button variant="contained" color="blue" size="large" onClick={handleGetYourCardButton}>
            Get Started Now
          </Button>
        </Container>
      </Box>

      {/* Footer */}
      <Box sx={{ py: 4, textAlign: 'center', fontSize: 14, color: 'text.secondary', bgcolor: '#fff' }}>
        &copy; {new Date().getFullYear()} World Meet Name. All rights reserved.
      </Box>
    </Box>
  );
}
