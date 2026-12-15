import { apiClient } from "@/lib/axios";
import { authClient } from "@/lib/auth-client";
import { useAuthStore } from "@/shared/store/auth.store";
import {
  AdminProfile,
  ForgotPasswordPayload,
  GeneralResponse,
  LoginPayload,
  LoginResponse,
  RefreshResponse,
  ResetPasswordPayload,
  SubscriptionPlan,
  TenantAgencyPayload,
  TenantOtpResendResponse,
  TenantRegisterPayload,
  TenantRegisterResponse,
} from "../types/auth.type";

export const login = async (payload: LoginPayload): Promise<LoginResponse> => {
  const result = await authClient.post("/admin/login", payload);
  return result.data;
};

export const refresh = async (): Promise<RefreshResponse> => {
  const token = useAuthStore.getState().user?.access_token;
  const result = await authClient.get("/admin/refresh", {
    headers: token ? { Authorization: `Bearer ${token}` } : undefined,
  });
  return result.data;
};

export const getProfile = async (): Promise<AdminProfile> => {
  const result = await apiClient.get("/admin/profile");
  return result.data;
};

// ─── Password recovery (no session, so authClient) ──────────────────

export const forgotPassword = async (
  payload: ForgotPasswordPayload,
): Promise<GeneralResponse> => {
  const result = await authClient.post("/admin/forget-password", payload);
  return result.data;
};

export const resetPassword = async (
  payload: ResetPasswordPayload,
): Promise<GeneralResponse> => {
  const result = await authClient.post("/admin/reset-password", payload);
  return result.data;
};

// ─── Tenant registration (no session yet, so authClient) ────────────

export const registerTenant = async (
  payload: TenantRegisterPayload,
): Promise<TenantRegisterResponse> => {
  const result = await authClient.post("/tenant/register/step1", payload);
  return result.data;
};

export const verifyTenantOtp = async (
  id: number,
  otp_code: string,
): Promise<GeneralResponse> => {
  const result = await authClient.put(`/tenant/${id}/otp/verify`, {
    otp_code,
  });
  return result.data;
};

export const resendTenantOtp = async (
  id: number,
): Promise<TenantOtpResendResponse> => {
  const result = await authClient.put(`/tenant/${id}/otp/resend`);
  return result.data;
};

export const setupTenantAgency = async (
  id: number,
  payload: TenantAgencyPayload,
): Promise<GeneralResponse> => {
  const body = new FormData();
  body.append("file", payload.logo);
  body.append("agency_name", payload.agency_name);
  body.append("business_type", payload.business_type);
  body.append("registration_number", payload.registration_number);
  body.append("country", payload.country);
  // The API takes the location as a JSON string.
  body.append(
    "location",
    JSON.stringify({ postcode: payload.postcode, address: payload.address }),
  );
  body.append("public_insurance", String(payload.public_insurance));
  body.append("employer_insurance", String(payload.employer_insurance));

  // authClient defaults to JSON, which would make axios serialise the
  // FormData; multipart lets the browser add the boundary itself.
  const result = await authClient.put(`/tenant/${id}/register/step2`, body, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return result.data;
};

export const chooseTenantPlan = async (
  id: number,
  subscription_id: number,
): Promise<GeneralResponse> => {
  const result = await authClient.put(`/tenant/${id}/register/step3`, {
    subscription_id,
  });
  return result.data;
};

// Public list (no session needed) despite living under /internal-admin.
export const getSubscriptionPlans = async (): Promise<SubscriptionPlan[]> => {
  const result = await authClient.get("/internal-admin/subscription/get-list", {
    params: { page: 1, size: 100 },
  });
  return result.data;
};
