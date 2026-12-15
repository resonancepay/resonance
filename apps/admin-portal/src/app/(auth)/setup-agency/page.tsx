import { SetupAgencyScreen } from "@/features/auth/screens/setup-agency.screen";
import { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Set Up Agency | Resonance Admin Portal",
};

// The screen reads search params, which needs a Suspense boundary.
function SetupAgencyPage() {
  return (
    <Suspense>
      <SetupAgencyScreen />
    </Suspense>
  );
}

export default SetupAgencyPage;
