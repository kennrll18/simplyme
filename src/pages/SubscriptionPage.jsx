import React from 'react';
import { Container, Typography, Grid, Card, CardContent, CardActions, Button } from '@mui/material';
import { loadStripe } from '@stripe/stripe-js';

const stripePromise = loadStripe('pk_test_YOUR_PUBLIC_KEY'); // Replace with your actual Stripe public key

const plans = [
  {
    title: 'Free',
    price: '$0',
    features: ['Basic QR sharing', 'Limited customization'],
    stripePriceId: null,
  },
  {
    title: 'Basic',
    price: '$4.99/mo',
    features: ['Custom branding', 'Social media links', 'Resume upload'],
    stripePriceId: 'price_4_99_PLACEHOLDER',
  },
  {
    title: 'Pro',
    price: '$9.99/mo',
    features: ['Analytics', 'Multiple cards', 'Priority support'],
    stripePriceId: 'price_9_99_PLACEHOLDER',
  },
];

function SubscriptionPage() {
  const handleSubscribe = async (priceId) => {
    if (!priceId) return;

    const stripe = await stripePromise;

    const response = await fetch('/create-checkout-session', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ priceId }),
    });

    const session = await response.json();
    await stripe.redirectToCheckout({ sessionId: session.id });
  };

  return (
    <Container maxWidth="md" sx={{ py: 6 }}>
      <Typography variant="h4" gutterBottom>
        Choose Your Plan
      </Typography>
      <Grid container spacing={4}>
        {plans.map((plan) => (
          <Grid item xs={12} md={4} key={plan.title}>
            <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <CardContent>
                <Typography variant="h5" gutterBottom>
                  {plan.title}
                </Typography>
                <Typography variant="h6">{plan.price}</Typography>
                <ul>
                  {plan.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </CardContent>
              <CardActions sx={{ mt: 'auto' }}>
                {plan.stripePriceId ? (
                  <Button fullWidth variant="contained" onClick={() => handleSubscribe(plan.stripePriceId)}>
                    Subscribe
                  </Button>
                ) : (
                  <Button fullWidth disabled>
                    Current Plan
                  </Button>
                )}
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}

export default SubscriptionPage;
