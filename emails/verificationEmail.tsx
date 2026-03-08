import {
  Html,
  Head,
  Font,
  Preview,
  Heading,
  Row,
  Section,
  Text
} from '@react-email/components';

interface VerificationEmailProps {
  username: string;
  otp: string;
}

export default function VerificationEmail({
  username,
  otp,
}: VerificationEmailProps) {
  return (
    <Html lang="en" dir="ltr">
      <Head>
        <title>Verification code</title>
        <Font
  fontFamily="Roboto"
  fallbackFontFamily={['Arial', 'Helvetica', 'sans-serif']}
  webFont={{
    url: 'https://fonts.googleapis.com/css2?family=Roboto:wght@400;700&display=swap',
    format: 'woff2',
  }}
  fontWeight={400}
  fontStyle="normal"
/>
      </Head>

      <Preview>Here&apos;s your verification code: {otp}</Preview>

      <Section>
        <Row>
          <Heading as="h1">Hello {username},</Heading>
        </Row>

        <Text>
          Thank you for signing up! Please use the following verification code
          to complete your registration:
        </Text>

        <Text>{otp}</Text>

        <Text>
          If you did not sign up for an account, please ignore this email.
        </Text>
      </Section>
    </Html>
  );
}