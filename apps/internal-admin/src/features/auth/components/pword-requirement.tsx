import { Container, Text } from "@resonance/ui";
import { CloseIcon, TickIcon } from "@resonance/ui/icons";

// Unmet rules are the highlighted ones here — the pill calls out what's
// still needed and fades back to grey once the rule passes.
export const PasswordRequirement = ({
  passed,
  requirement,
}: {
  passed: boolean;
  requirement: string;
}) => {
  return (
    <Container
      as="span"
      className={`flex items-center border px-2 py-1 rounded-4xl gap-2 ${passed ? "bg-muted border-border" : "bg-brand-tertiary-bg-light border-brand-tertiary-border"}`}
    >
      <Text
        className={`${passed ? "text-secondary" : "text-primary"}`}
        variant="bodyXSmall"
      >
        {requirement}
      </Text>
      {passed ? (
        <TickIcon size={12} className="text-secondary" />
      ) : (
        <CloseIcon size={12} className="text-primary" />
      )}
    </Container>
  );
};
