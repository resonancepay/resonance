"use client";
import { Button, Container, Input, Text } from "@resonance/ui";
import { InfoIcon, NextIcon } from "@resonance/ui/icons";
import { Tooltip } from "antd";
import { useRouter } from "next/navigation";
import { RegisterPrompt } from "../components/auth-link-prompt";
import { AuthWrapper } from "../components/wrappers/auth-wrapper";
import { useLoginScreen } from "../hooks/useAuth";

const ACCESS_ID_HELP =
  "Only needed if you're signing in to an agency account. Enter the Access ID your agency was given. Leave it blank to sign in to a Resonance account.";

export const LoginScreen = () => {
  const router = useRouter();
  const { formData, errors, handleChange, handleLogin, isPending } =
    useLoginScreen();

  return (
    <AuthWrapper authLabel="Welcome back 😎">
      <Container as="form" noValidate onSubmit={handleLogin}>
        <Container className="mb-4">
          <Input
            label="Access ID"
            labelSuffix={
              // Hover, tap or keyboard focus opens it, so it works on phones.
              <Tooltip
                title={ACCESS_ID_HELP}
                trigger={["hover", "click", "focus"]}
              >
                <Container
                  as="button"
                  type="button"
                  aria-label="What is an Access ID?"
                  // Inside the <label>, so stop the click focusing the input.
                  onClick={(e: React.MouseEvent) => e.preventDefault()}
                  className="ml-1 flex items-center text-secondary"
                >
                  <InfoIcon size={16} />
                </Container>
              </Tooltip>
            }
            placeholder="Enter your agency's access ID"
            value={formData.access_id}
            onChange={handleChange("access_id")}
            error={errors.access_id}
          />
        </Container>
        <Container className="mb-4">
          <Input
            placeholder="example@mail.com"
            label="Email Address"
            type="email"
            required
            value={formData.email}
            onChange={handleChange("email")}
            error={errors.email}
          />
        </Container>
        <Container className="mb-4">
          <Input
            label="Password"
            type="password"
            placeholder="Enter your password"
            value={formData.password}
            onChange={handleChange("password")}
            error={errors.password}
          />
          <Container className="flex justify-end mt-3">
            <Container
              as="button"
              type="button"
              onClick={() => router.push("/forgot-password")}
            >
              <Text variant="button" className="text-brand-tertiary-text-icons">
                Forgot password?
              </Text>
            </Container>
          </Container>
        </Container>
        <Container className="mt-8">
          <Button
            type="submit"
            className="w-full"
            variant="primary"
            rightIcon={<NextIcon />}
            disabled={isPending}
            loading={isPending}
          >
            Log In
          </Button>
        </Container>
      </Container>
      <RegisterPrompt />
    </AuthWrapper>
  );
};
