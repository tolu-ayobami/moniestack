export const API_ROUTES = {
  auth: {
    signup: "/auth/signup",
    signin: "/auth/signin",
    forgotPassword: "/auth/forgot-password",
    resetPassword: "/auth/reset-password",
    changePassword: "/auth/change-password",
    resendVerification: "/auth/resend-verification",
  },

  users: {
    me: "/users/me",
    updateProfile: "/users/update",
    uploadAvatar: "/users/upload-avatar",
  },

  payments: {
    initiate: "/payments/initiate",
    verify: "/payments/verify",
  },

  savings: {
    create: "/savings/create",
    history: "/savings/history",
    withdraw: "/savings/withdraw",
  },

  loans: {
    apply: "/loans/apply",
    preview: "/loans/preview",
    history: "/loans/history",
  },
} as const;
