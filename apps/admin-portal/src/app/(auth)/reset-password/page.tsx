import { ResetPasswordScreen } from "@/features/auth/screens/reset-password.screen";
import { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Reset Password | Resonance Admin Portal",
};

// The screen reads search params, which needs a Suspense boundary.
function ResetPassword() {
  return (
    <Suspense>
      <ResetPasswordScreen />
    </Suspense>
  );
}

export default ResetPassword;
