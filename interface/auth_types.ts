// types.ts
export type FormData = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  //nin: string;
  dob: string;
  consent: boolean;
  password: string;
  confirmPassword: string;
};

export interface SignupResponse {
  success: boolean;
  message: string;
  data: {
    userId: string;
    requiresOtp: boolean;
    otpReference: string;
  };
}

export type LoginRequest = {
  email: string;
  password: string;
};


export type LoginResponse = {
  success: boolean;
  message: string;
  data: {
    token: string;
    user: {
      id: string;
      fullName: string;
      role: string | null;
    };
    requiresOtp: boolean;
    otpReference: string;
  };
};


export type ForgotPasswordRequest = {
  email: string;
};

export type ForgotPasswordResponse = {
  success: boolean;
  message: string;
  data: {
    requiresOtp: boolean;
    otpReference: string;
  };
};

export type VerifyOtpRequest = {
  otp: string;
  otpReference?: string;
};

export type VerifyOtpResponse = {
  success: boolean;
  message: string;
  data: {
    resetSessionId?: string;
  };
};



export type ResetPasswordRequest = {
  resetSessionId: string;
  password: string;
  confirmPassword: string;
};


export type ResetPasswordResponse = {
  success: boolean;
  message: string;
  data?: {};
};




// types/auth.ts

export type ChangePasswordRequest = {
  oldPassword: string;
  newPassword: string;
  confirmPassword: string;
};

export type ChangePasswordResponse = {
  success: boolean;
  message: string;
};


