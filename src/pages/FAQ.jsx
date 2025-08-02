import React from 'react';
import { Accordion, AccordionSummary, AccordionDetails, Typography, Container, Box } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

const faqs = [
  {
    question: 'What is worldmeetname.com?',
    answer:
      "It's your digital business card! Easily share your info with a QR code. Include your resume, links, social media, phone number, and email—all in one place.",
  },
  {
    question: 'How do I share my card?',
    answer:
      'Just show your personal QR code to someone, or send them your custom link. They can scan or click and boom—they’ve got your info.',
  },
  {
    question: 'Can I update my card after creating it?',
    answer: 'Absolutely. You can log in anytime and edit your details. Everything updates instantly.',
  },
  {
    question: 'Is worldmeetname.com free?',
    answer:
      'Yep! You can get started and share your digital card for free. We might offer premium upgrades later, but the basics are all yours.',
  },
  {
    question: 'What kind of info can I include?',
    answer:
      'Your resume, portfolio links, LinkedIn, Instagram, email, phone number—basically whatever you want people to see.',
  },
  {
    question: 'Is my information secure?',
    answer: 'We take privacy seriously. You control what’s visible and can update or remove your info anytime.',
  },
];

function FAQPage() {
  return (
    <Container maxWidth="md">
      <Box py={6}>
        <Typography variant="h4" gutterBottom>
          Frequently Asked Questions
        </Typography>
        {faqs.map((faq) => (
          <Accordion key={faq.question}>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography variant="h6">{faq.question}</Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Typography>{faq.answer}</Typography>
            </AccordionDetails>
          </Accordion>
        ))}
      </Box>
    </Container>
  );
}

export default FAQPage;
