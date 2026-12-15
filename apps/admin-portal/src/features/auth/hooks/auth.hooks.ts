import { useMutation, useQuery } from "@tanstack/react-query";
import {
  chooseTenantPlan,
  forgotPassword,
  getProfile,
  getSubscriptionPlans,
  login,
  refresh,
  registerTenant,
  resendTenantOtp,
  resetPassword,
  setupTenantAgency,
  verifyTenantOtp,
} from "../services/auth.service";
import {
  ForgotPasswordPayload,
  GeneralResponse,
  LoginPayload,
  LoginResponse,
  RefreshResponse,
  ResetPasswordPayload,
  TenantAgencyPayload,
  TenantOtpResendResponse,
  TenantRegisterPayload,
  TenantRegisterResponse,
} from "../types/auth.type";

export const useLogin = (
  sc: (val: LoginResponse) => void,
  ec?: (err: any) => void,
) => {
  return useMutation({
    mutationFn: (payload: LoginPayload) => login(payload),
    onSuccess: sc,
    onError: ec,
  });
};

export const useRefresh = (
  sc: (val: RefreshResponse) => void,
  ec?: (err: any) => void,
) => {
  return useMutation({
    mutationFn: () => refresh(),
    onSuccess: sc,
    onError: ec,
  });
};

export const useProfile = () => {
  return useQuery({
    queryKey: ["admin-profile"],
    queryFn: () => getProfile(),
  });
};

export const useForgotPassword = (
  sc: (val: GeneralResponse) => void,
  ec?: (err: unknown) => void,
) => {
  return useMutation({
    mutationFn: (payload: ForgotPasswordPayload) => forgotPassword(payload),
    onSuccess: sc,
    onError: ec,
  });
};

export const useResetPassword = (
  sc: (val: GeneralResponse) => void,
  ec?: (err: unknown) => void,
) => {
  return useMutation({
    mutationFn: (payload: ResetPasswordPayload) => resetPassword(payload),
    onSuccess: sc,
    onError: ec,
  });
};

export const useRegisterTenant = (
  sc: (val: TenantRegisterResponse) => void,
  ec?: (err: unknown) => void,
) => {
  return useMutation({
    mutationFn: (payload: TenantRegisterPayload) => registerTenant(payload),
    onSuccess: sc,
    onError: ec,
  });
};

export const useVerifyTenantOtp = (
  sc: (val: GeneralResponse) => void,
  ec?: (err: unknown) => void,
) => {
  return useMutation({
    mutationFn: ({ id, otp }: { id: number; otp: string }) =>
      verifyTenantOtp(id, otp),
    onSuccess: sc,
    onError: ec,
  });
};

export const useResendTenantOtp = (
  sc: (val: TenantOtpResendResponse) => void,
  ec?: (err: unknown) => void,
) => {
  return useMutation({
    mutationFn: (id: number) => resendTenantOtp(id),
    onSuccess: sc,
    onError: ec,
  });
};

export const useSetupTenantAgency = (
  sc: (val: GeneralResponse) => void,
  ec?: (err: unknown) => void,
) => {
  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: number;
      payload: TenantAgencyPayload;
    }) => setupTenantAgency(id, payload),
    onSuccess: sc,
    onError: ec,
  });
};

export const useChooseTenantPlan = (
  sc: (val: GeneralResponse) => void,
  ec?: (err: unknown) => void,
) => {
  return useMutation({
    mutationFn: ({
      id,
      subscriptionId,
    }: {
      id: number;
      subscriptionId: number;
    }) => chooseTenantPlan(id, subscriptionId),
    onSuccess: sc,
    onError: ec,
  });
};

export const useSubscriptionPlans = () => {
  return useQuery({
    queryKey: ["subscription-plans"],
    queryFn: () => getSubscriptionPlans(),
    staleTime: 5 * 60 * 1000,
  });
};
