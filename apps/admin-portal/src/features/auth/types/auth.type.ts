export interface LoginPayload {
  email: string;
  password: string;
  // Tenant (agency) logins only; without it the API checks the main
  // Resonance accounts.
  access_id?: string;
}

export interface LoginResponse {
  access_token: string;
  token_type: string;
  must_change_password: boolean;
}

export interface RefreshResponse {
  access_token: string;
  token_type: string;
}

export interface AdminProfile {
  first_name: string;
  last_name: string;
  email: string;
  dob: string;
}

export interface GeneralResponse {
  success: boolean;
  detail: string;
}

export interface ForgotPasswordPayload {
  email: string;
  // Page the emailed link points to; the API appends ?token=… to it.
  reset_password_link: string;
  // Tenant (agency) accounts only, as on login.
  access_id?: string;
}

export interface ResetPasswordPayload {
  token: string;
  new_password: string;
  // Tenant (agency) accounts only, as on login.
  access_id?: string;
}

// ─── Tenant (agency) registration ───────────────────────────────────

export interface TenantRegisterPayload {
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  job_title: string;
  password: string;
}

export interface TenantRegisterResponse {
  success: boolean;
  user_id: number;
}

export interface TenantOtpResendResponse {
  otp_sent: boolean;
  user_id: number;
}

export interface TenantAgencyPayload {
  logo: File;
  agency_name: string;
  business_type: string;
  registration_number: string;
  country: string;
  postcode: string;
  address: string;
  public_insurance: boolean;
  employer_insurance: boolean;
}

// ─── Subscription plans (public list) ───────────────────────────────

export interface SubscriptionPlanMeta {
  active_cleaners: number;
  admin_account: number;
  assign_job: boolean;
  publish_job: boolean;
  // Any limit or flag the backend adds later.
  [key: string]: string | number | boolean | null | undefined;
}

export interface SubscriptionPlan {
  subscription_id: number;
  name: string;
  amount: number;
  subscribers: number;
  occurence: string;
  is_active: boolean;
  meta_data: SubscriptionPlanMeta;
}
