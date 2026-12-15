"use client";

import { Button, Container, Input } from "@resonance/ui";
import { NextIcon } from "@resonance/ui/icons";
import { AccessIdInput } from "../components/access-id-input";
import { RegisterPrompt } from "../components/auth-link-prompt";
import { AuthWrapper } from "../components/wrappers/auth-wrapper";
import { useForgotPasswordScreen } from "../hooks/usePasswordRecovery";

export const ForgotPasswordScreen = () => {
  const {
    email,
    setEmail,
    emailError,
    accessId,
    setAccessId,
    handleSubmit,
    isPending,
  } = useForgotPasswordScreen();

  return (
    <AuthWrapper
      authLabel="Recover your account"
      subAuthLabel="Enter your email address. We will send you a password reset link."
    >
      <Container as="form" noValidate onSubmit={handleSubmit}>
        <Container className="mb-4">
          <AccessIdInput
            value={accessId}
            onChange={(e) => setAccessId(e.target.value)}
          />
        </Container>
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
