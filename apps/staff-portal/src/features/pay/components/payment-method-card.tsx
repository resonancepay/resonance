import { Button, Container, Text } from "@resonance/ui";
import { AddIcon, BankIcon, CheckIcon } from "@resonance/ui/icons";
import { BankAccount } from "../types/pay.type";

interface PaymentMethodCardProps {
  account: BankAccount | null;
  onAddAccount: () => void;
  onChangeAccount: () => void;
}

const CARD =
  "bg-brand-secondary-bg-light border-[0.5px] border-brand-secondary-border rounded-xl";

const VerificationBadge = ({ verified }: { verified: boolean }) =>
  verified ? (
    <Container className="flex items-center gap-1.5 rounded-lg bg-brand-secondary-bg-bold pl-1 pr-2.5 py-1 shrink-0">
      <Container className="size-5 rounded-full bg-white flex items-center justify-center">
        <CheckIcon size={12} className="text-brand-secondary-bg-bold" />
      </Container>
      <Text variant="bodyXSmall" className="text-white">
        Verified
      </Text>
    </Container>
  ) : (
    // Not in the design yet: shown until the bank details are confirmed.
    <Container className="rounded-lg bg-warning-bg-light px-2.5 py-1 shrink-0">
      <Text variant="bodyXSmall" tone="warning">
        Pending verification
      </Text>
    </Container>
  );

export const PaymentMethodCard = ({
  account,
  onAddAccount,
  onChangeAccount,
}: PaymentMethodCardProps) => {
  // Empty state until the cleaner has added bank details.
  if (!account) {
    return (
      <Container
        className={`${CARD} px-6 py-6 flex flex-col items-center text-center gap-4`}
      >
        <BankIcon size={40} className="text-brand-secondary-text-icons" />
        <Container>
          <Text variant="h5" tone="primary" className="mb-1">
            Add your bank account details
          </Text>
          <Text variant="bodyXSmall" tone="primary">
            This will be used to receive your payouts for jobs done
          </Text>
        </Container>
        <Button
          size="small"
          variant="primary"
          leftIcon={<AddIcon size={16} />}
          onClick={onAddAccount}
        >
          Add account
        </Button>
      </Container>
    );
  }

  return (
    <Container className={`${CARD} px-5 py-5 flex flex-col gap-5`}>
      <Container className="flex items-center justify-between gap-3">
        <Text variant="bodySmall" tone="primary" className="truncate">
          {account.bank_name}
        </Text>
        <VerificationBadge verified={account.is_verified} />
      </Container>

      <Text variant="h4" tone="primary" className="tracking-wide break-all">
        {account.account_number}
      </Text>

      <Container className="flex items-center justify-between gap-3">
        <Text variant="bodySmall" tone="primary" className="truncate">
          {account.account_name}
        </Text>
        <Button size="small" variant="primary" onClick={onChangeAccount}>
          Change
        </Button>
      </Container>
    </Container>
  );
};
