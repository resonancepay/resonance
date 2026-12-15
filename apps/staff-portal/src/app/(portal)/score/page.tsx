import { ScoreScreen } from "@/features/score/screens/score.screen";
import { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Quality Score | Resonance Staff Portal",
};

function Score() {
  return <ScoreScreen />;
}

export default Score;
