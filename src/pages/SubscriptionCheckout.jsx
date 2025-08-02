import React from 'react';
import { loadStripe } from '@stripe/stripe-js';
import { EmbeddedCheckoutProvider, EmbeddedCheckout } from '@stripe/react-stripe-js';
import { Box } from '@mui/material';

const stripePromise = loadStripe('pk_test_JbU2ym682785TkBFeB69S3p4', {});

function SubscriptionCheckout() {
  return (
    <Box>
      <EmbeddedCheckoutProvider
        stripe={stripePromise}
        options={{
          clientSecret:
            'cs_test_a17RHO5AfuBv1TX7yVnj8otXnzjCh5RHHEAdQ449C89vpv6WPetod1dU8u_secret_fidwbEhqYWAnPydgaGdgYWFgYScpJ2lkfGpwcVF8dWAnPyd2bGtiaWBabHFgaCcpJ3dgYWx3YGZxSmtGamh1aWBxbGprJz8nZGlyZHx2J3gl',
        }}
      >
        <EmbeddedCheckout />
      </EmbeddedCheckoutProvider>
    </Box>
  );
}

export default SubscriptionCheckout;
