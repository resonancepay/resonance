"use client";

import { Button, Container, Input, Text } from "@resonance/ui";
import { NextIcon } from "@resonance/ui/icons";
import { AuthLinkPrompt, RegisterPrompt } from "../components/auth-link-prompt";
import { AuthWrapper } from "../components/wrappers/auth-wrapper";
import { useForgotPasswordScreen } from "../hooks/usePasswordRecovery";

export const ForgotPasswordScreen = () => {
  const { email, setEmail, emailError, sentTo, handleSubmit, isPending } =
    useForgotPasswordScreen();

  if (sentTo) {
    return (
      <AuthWrapper
        authLabel="Check your email"
        subAuthLabel={
          <Text className="text-secondary" variant="bodySmall">
            If an account exists for{" "}
            <Text as="span" variant="bodySmall" tone="primary">
              {sentTo}
            </Text>
            , we&apos;ve sent a link to reset your password.
          </Text>
        }
      >
        <AuthLinkPrompt
          prompt="Remembered your password?"
          linkLabel="Log In"
          href="/login"
        />
      </AuthWrapper>
    );
  }

  return (
    <AuthWrapper
      authLabel="Recover your account"
      subAuthLabel="Enter your email address. We will send you a password reset link."
    >
      <Container as="form" noValidate onSubmit={handleSubmit}>
        <Container className="mb-4">
          <Input
            placeholder="example@mail.com"
            label="Email Address"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={emailError}
          />
        </Container>
        <Container className="mt-8">
          <Button
            type="submit"
            className="w-full"
            variant="primary"
            rightIcon={<NextIcon />}
            loading={isPending}
          >
            Confirm Email
          </Button>
        </Container>
      </Container>
      <RegisterPrompt />
    </AuthWrapper>
  );
};
