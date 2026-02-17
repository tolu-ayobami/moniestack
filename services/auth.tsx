import signupMock from '@/mock_apis/auth/signup.json';
import loginMock from '../mock_apis/auth/login.json';
import forgotPasswordMock from '@/mock_apis/auth/forgot_password.json';
import verifyOtpMock from '@/mock_apis/auth/verify_otp.json';
import { SignupResponse, FormData  } from '@/interface/auth_types';
import type { ChangePasswordRequest, ChangePasswordResponse, ForgotPasswordRequest, ForgotPasswordResponse, ResetPasswordRequest, ResetPasswordResponse, VerifyOtpRequest, VerifyOtpResponse } from '@/interface/auth_types';
import type { LoginRequest, LoginResponse } from '@/interface/auth_types';
import  resetPasswordMock  from '@/mock_apis/auth/reset_password.json';
import  changePasswordMock  from '@/mock_apis/auth/change_password.json';


export const signup = async (data: FormData): Promise<SignupResponse> => {
  console.log('Signup request:', data);
  await new Promise(res => setTimeout(res, 500));
  return signupMock.response;
};

export const login = async (data: LoginRequest): Promise<LoginResponse> => {
  console.log('Login request:', data);
  await new Promise(res => setTimeout(res, 500));
  return loginMock.response;
};

export const forgotPassword = async (data: ForgotPasswordRequest): Promise<ForgotPasswordResponse> => {
  console.log('Forgot password request:', data);

  // simulate network delay
  await new Promise((res) => setTimeout(res, 500));

  return forgotPasswordMock.response;
};

export const verifyOtp = async (
  data: VerifyOtpRequest
): Promise<VerifyOtpResponse> => {
  console.log('Verify OTP request:', data);

  await new Promise((res) => setTimeout(res, 500));

  return verifyOtpMock.response;
};



export const resetPassword = async (
  data: ResetPasswordRequest): Promise<ResetPasswordResponse> => {
  console.log('Reset password request:', data);

  await new Promise((res) => setTimeout(res, 500));

  return resetPasswordMock.response;
};

export const changePassword = async (
  data: ChangePasswordRequest
): Promise<ChangePasswordResponse> => {
  console.log('Change password request:', data);

  await new Promise((res) => setTimeout(res, 500));

  return changePasswordMock.response;
};


