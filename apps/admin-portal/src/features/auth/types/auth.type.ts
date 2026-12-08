export interface LoginPayload {
  email: string;
  password: string;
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
}

export interface ResetPasswordPayload {
  token: string;
  new_password: string;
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
