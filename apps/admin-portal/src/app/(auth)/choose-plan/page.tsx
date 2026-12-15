import { ChoosePlanScreen } from "@/features/auth/screens/choose-plan.screen";
import { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Choose a Plan | Resonance Admin Portal",
};

// The screen reads search params, which needs a Suspense boundary.
function ChoosePlanPage() {
  return (
    <Suspense>
      <ChoosePlanScreen />
    </Suspense>
  );
}

export default ChoosePlanPage;
