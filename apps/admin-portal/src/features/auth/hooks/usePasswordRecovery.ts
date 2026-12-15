import { FormEvent, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useToast } from "@/shared/toast";
import { useForgotPassword, useResetPassword } from "./auth.hooks";
import { getApiErrorMessage } from "../utils/api-error";
import { PASSWORD_REQUIREMENTS } from "../utils/password-requirements";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const useForgotPasswordScreen = () => {
  const router = useRouter();
  const { addToast } = useToast();
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [accessId, setAccessId] = useState("");

  // Same as the internal admin: confirm with a toast and go back to login.
  const { mutate, isPending } = useForgotPassword(
    () => {
      addToast({
        variant: "success",
        title: "Reset link sent",
        description: "Password reset link sent to email",
      });
      router.replace("/login");
    },
    (e) =>
      addToast({
        variant: "error",
        title: "Couldn't send reset link",
        description: getApiErrorMessage(e, "Please try again."),
      }),
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const value = email.trim();
    if (!value) return setEmailError("Email address is required");
    if (!EMAIL_REGEX.test(value))
      return setEmailError("Please enter a valid email address");

    // The emailed link comes back to this app's reset page with ?token=….
    // Like login, the Access ID is only sent when one was entered.
    const access_id = accessId.trim();
    mutate({
      email: value,
      reset_password_link: `${window.location.origin}/reset-password`,
      ...(access_id && { access_id }),
    });
  };

  return {
    email,
    setEmail: (value: string) => {
      setEmail(value);
      if (emailError) setEmailError("");
    },
    emailError,
    accessId,
    setAccessId,
    handleSubmit,
    isPending,
  };
};

export const useResetPasswordScreen = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { addToast } = useToast();
  const token = searchParams.get("token") ?? "";
  const [password, setPassword] = useState("");
  const [accessId, setAccessId] = useState("");

  const requirements = PASSWORD_REQUIREMENTS.map((rule) => ({
    label: rule.label,
    passed: rule.regex.test(password),
  }));
  const allRequirementsMet = requirements.every((rule) => rule.passed);

  const { mutate, isPending } = useResetPassword(
    () => router.push("/reset-success"),
    (e) =>
      addToast({
        variant: "error",
        title: "Couldn't reset password",
        description: getApiErrorMessage(
          e,
          "This reset link may have expired. Please request a new one.",
        ),
      }),
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!allRequirementsMet) return;
    if (!token) {
      addToast({
        variant: "error",
        title: "Invalid reset link",
        description:
          "Open the link from your reset email, or request a new one.",
      });
      return;
    }
    // Like login, the Access ID is only sent when one was entered.
    const access_id = accessId.trim();
    mutate({ token, new_password: password, ...(access_id && { access_id }) });
  };

  return {
    password,
    setPassword,
    accessId,
    setAccessId,
    requirements,
    allRequirementsMet,
    hasToken: !!token,
    handleSubmit,
    isPending,
  };
};
