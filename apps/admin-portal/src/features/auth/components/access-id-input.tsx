"use client";

import { Container, Input } from "@resonance/ui";
import { InfoIcon } from "@resonance/ui/icons";
import { Tooltip } from "antd";
import { ChangeEvent } from "react";

const ACCESS_ID_HELP =
  "Only needed for agency accounts. Enter the Access ID your agency was given. Leave it blank for a Resonance account.";

interface AccessIdInputProps {
  value: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  error?: string;
}

// Optional tenant Access ID, shared by the login and forgot-password forms.
// The API checks the main Resonance accounts when it's left out.
export const AccessIdInput = ({
  value,
  onChange,
  error,
}: AccessIdInputProps) => (
  <Input
    label="Access ID"
    labelSuffix={
      // Hover, tap or keyboard focus opens it, so it works on phones.
      <Tooltip title={ACCESS_ID_HELP} trigger={["hover", "click", "focus"]}>
        <Container
          as="button"
          type="button"
          aria-label="What is an Access ID?"
          // Inside the <label>, so stop the click focusing the input.
          onClick={(e: React.MouseEvent) => e.preventDefault()}
          className="ml-1 flex items-center text-secondary"
        >
          <InfoIcon size={16} />
        </Container>
      </Tooltip>
    }
    placeholder="Enter your agency's access ID"
    value={value}
    onChange={onChange}
    error={error}
  />
);
