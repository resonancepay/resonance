import { Container, Tag } from "@resonance/ui";
import { getPlanTagVariant } from "../utils/billing-placeholder";

interface PlanTagsProps {
  plan: string;
  isTrial?: boolean;
  trialLabel?: string;
}

export const PlanTags = ({ plan, isTrial, trialLabel = "Trial" }: PlanTagsProps) => (
  <Container className="flex items-center gap-1.5">
    <Tag label={plan} variant={getPlanTagVariant(plan)} />
    {isTrial && <Tag label={trialLabel} variant="gray" />}
  </Container>
);
