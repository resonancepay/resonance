"use client";

import { Button, Container, Input, Modal, Select, Text } from "@resonance/ui";
import { CheckIcon, SuccessIcon } from "@resonance/ui/icons";
import { useState } from "react";
import { BankAccount, BankAccountModalMode } from "../../types/pay.type";
import { PLACEHOLDER_BANKS } from "../../utils/pay-placeholder";

interface BankAccountModalProps {
  mode: BankAccountModalMode | null;
  onClose: () => void;
  // Looks up the account holder's name; rejects if the number isn't found.
  onVerify: (bankName: string, accountNumber: string) => Promise<string>;
  onSave: (account: BankAccount) => void;
}

// "12345678921" → "1234*****21"
const maskAccountNumber = (number: string) =>
  `${number.slice(0, 4)}${"*".repeat(Math.max(0, number.length - 6))}${number.slice(-2)}`;

const BankAccountForm = ({
  mode,
  onClose,
  onVerify,
  onSave,
}: BankAccountModalProps & { mode: BankAccountModalMode }) => {
  const [bankName, setBankName] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [accountName, setAccountName] = useState<string | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);
  const [error, setError] = useState<string | undefined>();

  // Any change to the bank or number needs verifying again.
  const resetVerification = () => {
    setAccountName(null);
    setError(undefined);
  };

  const canVerify = !!bankName && accountNumber.length > 0 && !isVerifying;

  const handleVerify = async () => {
    if (!canVerify) return;
    setIsVerifying(true);
    setError(undefined);
    try {
      setAccountName(await onVerify(bankName, accountNumber));
    } catch (err) {
      setAccountName(null);
      setError(
        err instanceof Error ? err.message : "Couldn't verify this account.",
      );
    } finally {
      setIsVerifying(false);
    }
  };

  const handleSave = () => {
    if (!accountName) return;
    onSave({
      bank_name: bankName,
      account_number: maskAccountNumber(accountNumber),
      account_name: accountName,
      is_verified: true,
    });
  };

  return (
    <>
      <Container className="px-2 pt-2 pb-3 border-b border-border">
        <Text variant="h5" tone="primary">
          {mode === "add" ? "Add" : "Change"} Bank Account Details
        </Text>
      </Container>

      <Container className="px-2 py-5 flex flex-col gap-4">
        <Select
          label="Bank Account"
          required
          variant2
          placeholder="Select Bank"
          options={PLACEHOLDER_BANKS.map((bank) => ({
            label: bank,
            value: bank,
          }))}
          value={bankName || undefined}
          onChange={(value) => {
            setBankName(value);
            resetVerification();
          }}
        />

        <Container className="relative">
          <Input
            label="Bank Number"
            required
            variant2
            inputMode="numeric"
            autoComplete="off"
            placeholder="Enter Number"
            className="pr-20"
            value={accountNumber}
            error={error}
            onChange={(e) => {
              setAccountNumber(e.target.value.replace(/\D/g, ""));
              resetVerification();
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleVerify();
            }}
          />
          {/* Sits over the input's right edge (label row is 28px tall). */}
          <Container
            as="button"
            type="button"
            disabled={!canVerify}
            onClick={handleVerify}
            className="absolute right-3 top-7 h-10 flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Text variant="bodySmall" tone="success">
              {isVerifying ? "Verifying…" : "Verify"}
            </Text>
          </Container>
        </Container>

        {accountName && (
          <Container className="flex items-center justify-between gap-3 rounded-xl bg-brand-secondary-bg-light border border-brand-secondary-border px-3 py-3">
            <Text variant="bodyXSmall" tone="primary">
              Account Name:
            </Text>
            <Container className="flex items-center gap-2 min-w-0">
              <Text variant="bodyXSmall" tone="primary" className="truncate">
                {accountName}
              </Text>
              <SuccessIcon
                size={18}
                className="text-success-text-icons shrink-0"
              />
            </Container>
          </Container>
        )}
      </Container>

      <Container className="border-t-[0.5px] border-border pt-4 px-2 pb-2 flex gap-2.5">
        <Button className="w-full" variant="neutral" onClick={onClose}>
          Cancel
        </Button>
        <Button
          className="w-full"
          variant="primary"
          rightIcon={<CheckIcon size={16} />}
          disabled={!accountName}
          onClick={handleSave}
        >
          Save
        </Button>
      </Container>
    </>
  );
};

export const BankAccountModal = (props: BankAccountModalProps) => {
  // Keep the last mode while the modal fades out, so the title doesn't flip.
  const [lastMode, setLastMode] = useState<BankAccountModalMode>("add");
  if (props.mode && props.mode !== lastMode) setLastMode(props.mode);

  return (
    <Modal isOpen={!!props.mode} onClose={props.onClose} width={420}>
      {/* Remounts on each open so the form starts empty. */}
      <BankAccountForm
        key={String(!!props.mode)}
        {...props}
        mode={props.mode ?? lastMode}
      />
    </Modal>
  );
};
