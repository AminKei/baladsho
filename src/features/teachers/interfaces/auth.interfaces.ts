import type { AccountType, AuthSession } from "@/features/authentication/types/auth.types";

export interface LoginRequest {
  phoneNumber: string;
  accountType: AccountType;
}

export interface VerifyOtpRequest {
  phoneNumber: string;
  code: string;
  accountType: AccountType;
}

export interface AuthResponse {
  session: AuthSession;
  accountType: AccountType;
}