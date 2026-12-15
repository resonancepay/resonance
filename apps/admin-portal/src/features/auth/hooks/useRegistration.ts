import { ChangeEvent, FormEvent, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useEditAccountForm } from "@/features/settings/hooks/useEditAccountForm";
import { AgencyBusinessInfo } from "@/features/settings/types/settings.type";
import { useToast } from "@/shared/toast";
import {
  useChooseTenantPlan,
  useRegisterTenant,
  useResendTenantOtp,
  useSetupTenantAgency,
  useSubscriptionPlans,
  useVerifyTenantOtp,
} from "./auth.hooks";
import { registerSchema, RegisterSchema } from "../types/auth.schema";
import { PASSWORD_REQUIREMENTS } from "../utils/password-requirements";
import { getApiErrorMessage } from "../utils/api-error";
import { toPlanCard, TRIAL_DAYS } from "../utils/subscription-plans";
import { SubscriptionPlan } from "../types/auth.type";

// Agency registration is 3 API steps keyed by the user_id step 1 returns.
// That id (and the email, for display) rides along in the URL, so a refresh
// mid-flow doesn't lose it.

type RegisterErrors = Partial<Record<keyof RegisterSchema, string>>;

const EMPTY_REGISTER: RegisterSchema = {
  first_name: "",
  last_name: "",
  email: "",
  phone: "",
  role: "",
  password: "",
};

// Reads ?id= and sends the user back to the start if it's missing.
const useTenantId = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const raw = Number(searchParams.get("id"));
  const tenantId = Number.isInteger(raw) && raw > 0 ? raw : null;

  useEffect(() => {
    if (tenantId === null) router.replace("/register");
  }, [tenantId, router]);

  return tenantId;
};

export const useRegisterScreen = () => {
  const router = useRouter();
  const { addToast } = useToast();
  const [formData, setFormData] = useState<RegisterSchema>(EMPTY_REGISTER);
  const [errors, setErrors] = useState<RegisterErrors>({});
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  const requirements = PASSWORD_REQUIREMENTS.map((rule) => ({
    label: rule.label,
    passed: rule.regex.test(formData.password),
  }));
  const allRequirementsMet = requirements.every((rule) => rule.passed);

  const { mutate, isPending } = useRegisterTenant(
    (data) => {
      const params = new URLSearchParams({
        id: String(data.user_id),
        email: formData.email,
      });
      router.push(`/verify-email?${params.toString()}`);
    },
    (e) =>
      addToast({
        variant: "error",
        title: "Registration failed",
        description: getApiErrorMessage(
          e,
          "We couldn't create your account. Please try again.",
        ),
      }),
  );

  const setField = (field: keyof RegisterSchema, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleChange =
    (field: keyof RegisterSchema) => (e: ChangeEvent<HTMLInputElement>) =>
      setField(field, e.target.value);

  const handleRegister = (e: FormEvent) => {
    e.preventDefault();
    const result = registerSchema.safeParse(formData);
    if (!result.success) {
      const fieldErrors: RegisterErrors = {};
      result.error.issues.forEach((issue) => {
        const field = issue.path[0] as keyof RegisterSchema;
        if (!fieldErrors[field]) fieldErrors[field] = issue.message;
      });
      setErrors(fieldErrors);
      return;
    }
    if (!allRequirementsMet || !agreedToTerms) return;

    const { role, ...rest } = result.data;
    mutate({ ...rest, job_title: role });
  };

  return {
    formData,
    errors,
    agreedToTerms,
    setAgreedToTerms,
    requirements,
    allRequirementsMet,
    handleChange,
    handlePhoneChange: (value: string) => setField("phone", value),
    handleRegister,
    isPending,
  };
};

const RESEND_OTP_SECONDS = 50;

export const useVerifyEmailScreen = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { addToast } = useToast();
  const tenantId = useTenantId();
  const email = searchParams.get("email") ?? "";

  const [otp, setOtp] = useState("");
  const [otpError, setOtpError] = useState("");
  const [resendCountdown, setResendCountdown] = useState(RESEND_OTP_SECONDS);

  // Same countdown as the client-portal verify screen.
  useEffect(() => {
    const timer = setInterval(() => {
      setResendCountdown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const verify = useVerifyTenantOtp(
    () => router.push(`/setup-agency?id=${tenantId}`),
    (e) =>
      setOtpError(
        getApiErrorMessage(e, "That code didn't work. Please try again."),
      ),
  );

  const resend = useResendTenantOtp(
    () => {
      setResendCountdown(RESEND_OTP_SECONDS);
      addToast({
        variant: "success",
        title: "Code sent",
        description: "We've sent a new code to your email address.",
      });
    },
    (e) =>
      addToast({
        variant: "error",
        title: "Couldn't resend code",
        description: getApiErrorMessage(e, "Please try again in a moment."),
      }),
  );

  const handleVerifyEmail = (e: FormEvent) => {
    e.preventDefault();
    if (tenantId === null) return;
    if (otp.length < 6) {
      setOtpError("Please enter the complete 6-digit code.");
      return;
    }
    setOtpError("");
    verify.mutate({ id: tenantId, otp });
  };

  const handleResendOtp = () => {
    if (resendCountdown > 0 || tenantId === null || resend.isPending) return;
    setOtpError("");
    resend.mutate(tenantId);
  };

  return {
    email,
    otp,
    setOtp: (value: string) => {
      setOtp(value);
      if (otpError) setOtpError("");
    },
    otpError,
    resendCountdown,
    handleVerifyEmail,
    handleResendOtp,
    isVerifying: verify.isPending,
    isResending: resend.isPending,
    handleBack: () => router.push("/register"),
  };
};

const EMPTY_AGENCY: AgencyBusinessInfo = {
  agency_name: "",
  business_type: "",
  registration_number: "",
  operating_country: "",
  business_location: "",
  public_liability_insurance: "",
  employers_liability_insurance: "",
};

export const useSetupAgencyScreen = () => {
  const router = useRouter();
  const { addToast } = useToast();
  const tenantId = useTenantId();

  const { mutate, isPending } = useSetupTenantAgency(
    () => router.push(`/choose-plan?id=${tenantId}`),
    (e) =>
      addToast({
        variant: "error",
        title: "Couldn't save agency details",
        description: getApiErrorMessage(e, "Please try again."),
      }),
  );

  // Same form (and validation, logo included) as the Settings "Edit Account"
  // drawer.
  const form = useEditAccountForm(true, EMPTY_AGENCY, "", (values) => {
    if (tenantId === null || !values.logo) return;
    mutate({
      id: tenantId,
      payload: {
        logo: values.logo,
        agency_name: values.agency_name,
        business_type: values.business_type,
        registration_number: values.registration_number,
        country: values.operating_country,
        postcode: values.postcode,
        address: values.business_location,
        // The API only takes yes/no; "Not Applicable" counts as no.
        public_insurance: values.public_liability_insurance === "YES",
        employer_insurance: values.employers_liability_insurance === "YES",
      },
    });
  });

  return { form, isPending, handleBack: () => router.back() };
};

export const useChoosePlanScreen = () => {
  const router = useRouter();
  const { addToast } = useToast();
  const tenantId = useTenantId();
  const [chosenId, setChosenId] = useState<number | null>(null);
  const plansQuery = useSubscriptionPlans();

  // Only plans the internal admin hasn't suspended can be signed up to.
  const plans = (plansQuery.data ?? [])
    .filter((plan) => plan.is_active)
    .map((plan) => ({ id: plan.subscription_id, card: toPlanCard(plan) }));

  const { mutate, isPending } = useChooseTenantPlan(
    () => router.push("/registration-success"),
    (e) =>
      addToast({
        variant: "error",
        title: "Couldn't choose plan",
        description: getApiErrorMessage(e, "Please try again."),
      }),
  );

  const handleChoosePlan = (
    subscriptionId: SubscriptionPlan["subscription_id"],
  ) => {
    if (tenantId === null || isPending) return;
    setChosenId(subscriptionId);
    mutate({ id: tenantId, subscriptionId });
  };

  return {
    plans,
    isLoading: plansQuery.isPending,
    loadError: plansQuery.isError
      ? getApiErrorMessage(plansQuery.error, "We couldn't load the plans.")
      : "",
    retry: () => plansQuery.refetch(),
    handleChoosePlan,
    pendingPlanId: isPending ? chosenId : null,
  };
};

export const useRegistrationSuccessScreen = () => {
  const router = useRouter();

  const startDate = new Date();
  startDate.setDate(startDate.getDate() + TRIAL_DAYS);

  return {
    trialDays: TRIAL_DAYS,
    startDate: startDate.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }),
    // Registration doesn't return a token, so the agency logs in first;
    // the login screen then takes them to the dashboard.
    handleGoToDashboard: () => router.push("/login"),
  };
};
