"use client";

import { Button, Container, Input } from "@resonance/ui";
import { TickIcon } from "@resonance/ui/icons";
import { AccessIdInput } from "../components/access-id-input";
import { PasswordRequirement } from "../components/pword-requirement";
import { RegisterPrompt } from "../components/auth-link-prompt";
import { AuthWrapper } from "../components/wrappers/auth-wrapper";
import { useResetPasswordScreen } from "../hooks/usePasswordRecovery";

// The reset email links here with ?token=…, which goes back with the new
// password.
export const ResetPasswordScreen = () => {
  const {
    password,
    setPassword,
    accessId,
    setAccessId,
    requirements,
    allRequirementsMet,
    handleSubmit,
    isPending,
  } = useResetPasswordScreen();

  return (
    <AuthWrapper authLabel="Reset your account password">
      <Container as="form" onSubmit={handleSubmit}>
        <Container className="mb-4">
          <AccessIdInput
            value={accessId}
            onChange={(e) => setAccessId(e.target.value)}
          />
        </Container>
        <Container className="mb-4">
          <Input
            placeholder="Enter your new password"
            label="New Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </Container>
        <Container className="mb-6 flex items-center gap-2 flex-wrap">
          {requirements.map((rule) => (
            <PasswordRequirement
              key={rule.label}
              requirement={rule.label}
              passed={rule.passed}
            />
          ))}
        </Container>
        <Container className="mt-8">
          <Button
            type="submit"
            className="w-full"
            variant="primary"
            rightIcon={<TickIcon size={20} />}
            disabled={!allRequirementsMet}
            loading={isPending}
          >
            Save Password
          </Button>
        </Container>
      </Container>
      <RegisterPrompt />
    </AuthWrapper>
  );
};
