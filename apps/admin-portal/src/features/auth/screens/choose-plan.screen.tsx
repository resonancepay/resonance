"use client";

import { PlanOptionCard } from "@/features/settings/components/plan-option-card";
import { Button, Container, Text } from "@resonance/ui";
import { AuthWrapper } from "../components/wrappers/auth-wrapper";
import { useChoosePlanScreen } from "../hooks/useRegistration";

// Same plan cards as the Settings "Choose a Plan" drawer, filled from the
// subscriptions API.
export const ChoosePlanScreen = () => {
  const {
    plans,
    isLoading,
    loadError,
    retry,
    handleChoosePlan,
    pendingPlanId,
  } = useChoosePlanScreen();

  return (
    <AuthWrapper step={3} authLabel="Choose a plan for your operations">
      {isLoading ? (
        <Text variant="bodySmall" tone="secondary" className="text-center">
          Loading plans…
        </Text>
      ) : loadError ? (
        <Container className="flex flex-col items-center gap-4">
          <Text variant="bodySmall" tone="secondary" className="text-center">
            {loadError}
          </Text>
          <Button size="small" variant="neutral" onClick={retry}>
            Try again
          </Button>
        </Container>
      ) : plans.length === 0 ? (
        <Text variant="bodySmall" tone="secondary" className="text-center">
          No plans are available right now. Please check back later.
        </Text>
      ) : (
        <Container className="flex flex-col gap-4">
          {plans.map(({ id, card }) => (
            <PlanOptionCard
              key={id}
              option={card}
              loading={pendingPlanId === id}
              disabled={pendingPlanId !== null}
              onChoose={() => handleChoosePlan(id)}
            />
          ))}
        </Container>
      )}
    </AuthWrapper>
  );
};
