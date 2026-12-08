"use client";

import { useSubscriptionPlans } from "@/features/auth/hooks/auth.hooks";
import { SubscriptionPlan } from "@/features/auth/types/auth.type";
import { getApiErrorMessage } from "@/features/auth/utils/api-error";
import { toPlanCard } from "@/features/auth/utils/subscription-plans";
import { Button, Container, SideDrawer, Text } from "@resonance/ui";
import { CloseIcon } from "@resonance/ui/icons";
import { PlanOptionCard } from "../plan-option-card";

interface ChoosePlanDrawerProps {
  isOpen: boolean;
  currentPlan: string;
  onClose: () => void;
  onChoose: (plan: SubscriptionPlan) => void;
}

// Same plans (and cards) as the "Choose a plan" registration step.
export const ChoosePlanDrawer = ({
  isOpen,
  currentPlan,
  onClose,
  onChoose,
}: ChoosePlanDrawerProps) => {
  const { data, isPending, isError, error, refetch } = useSubscriptionPlans();
  // Suspended plans can't be switched to.
  const plans = (data ?? []).filter((plan) => plan.is_active);

  return (
    <SideDrawer isOpen={isOpen} onClose={onClose} width={460}>
      <Container className="flex items-center gap-3 px-4 py-4 border-b border-border">
        <Container
          as="button"
          type="button"
          onClick={onClose}
          className="p-2 rounded-lg bg-muted flex items-center justify-center"
        >
          <CloseIcon size={20} className="text-primary" />
        </Container>
        <Text variant="h5" tone="primary">
          Choose a Plan
        </Text>
      </Container>

      <Container className="flex-1 flex flex-col overflow-hidden">
        <Container className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-4">
          {isPending ? (
            <Text variant="bodySmall" tone="secondary" className="text-center">
              Loading plans…
            </Text>
          ) : isError ? (
            <Container className="flex flex-col items-center gap-4">
              <Text
                variant="bodySmall"
                tone="secondary"
                className="text-center"
              >
                {getApiErrorMessage(error, "We couldn't load the plans.")}
              </Text>
              <Button size="small" variant="neutral" onClick={() => refetch()}>
                Try again
              </Button>
            </Container>
          ) : plans.length === 0 ? (
            <Text variant="bodySmall" tone="secondary" className="text-center">
              No plans are available right now.
            </Text>
          ) : (
            plans.map((plan) => (
              <PlanOptionCard
                key={plan.subscription_id}
                option={toPlanCard(plan)}
                isCurrent={plan.name === currentPlan}
                onChoose={() => onChoose(plan)}
              />
            ))
          )}
        </Container>

        <Container className="border-t border-border px-4 py-4">
          <Button
            type="button"
            className="w-full"
            variant="neutral"
            onClick={onClose}
          >
            Cancel
          </Button>
        </Container>
      </Container>
    </SideDrawer>
  );
};
