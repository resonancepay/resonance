import { Button, Container, Tag, Text } from "@resonance/ui";
import { CheckIcon, GiftIcon } from "@resonance/ui/icons";
import { PlanCardOption } from "../types/billing.type";
import { formatPounds, getPlanTagVariant } from "../utils/billing-placeholder";

interface PlanOptionCardProps {
  option: PlanCardOption;
  isCurrent?: boolean;
  loading?: boolean;
  disabled?: boolean;
  onChoose: () => void;
}

export const PlanOptionCard = ({
  option,
  isCurrent,
  loading,
  disabled,
  onChoose,
}: PlanOptionCardProps) => {
  return (
    <Container className="bg-surface border border-border rounded-2xl p-4 flex gap-4">
      <Container className="flex-1 flex flex-col justify-between gap-6">
        <Container className="flex flex-col gap-3">
          <Container>
            <Tag label={option.plan} variant={getPlanTagVariant(option.plan)} />
          </Container>
          <Container className="flex items-baseline gap-1">
            <Text variant="h3" tone="primary">
              {formatPounds(
                option.amount,
                Number.isInteger(option.amount) ? 0 : 2,
              )}
            </Text>
            <Text variant="bodyXSmall" tone="primary">
              /{option.occurrence}
            </Text>
          </Container>
        </Container>
        <Container>
          {isCurrent ? (
            <Tag label="Active" variant="success" />
          ) : (
            <Button
              size="small"
              variant="neutral"
              onClick={onChoose}
              loading={loading}
              disabled={disabled}
            >
              Choose this plan
            </Button>
          )}
        </Container>
      </Container>

      <Container className="flex-1 flex flex-col gap-2">
        {option.features.map((feature) => (
          <Container key={feature} className="flex items-start gap-2">
            <CheckIcon size={14} className="text-secondary shrink-0 mt-0.5" />
            <Text variant="bodyXSmall" tone="primary">
              {feature}
            </Text>
          </Container>
        ))}
        {option.free_trial && (
          <Container className="flex items-center gap-2">
            <GiftIcon
              size={14}
              className="text-brand-secondary-text-icons shrink-0"
            />
            <Text
              variant="bodyXSmall"
              className="text-brand-secondary-text-icons"
            >
              {option.free_trial}
            </Text>
          </Container>
        )}
      </Container>
    </Container>
  );
};
