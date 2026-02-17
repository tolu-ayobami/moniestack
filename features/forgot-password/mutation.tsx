
import { useMutation } from '@tanstack/react-query';
import { forgotPassword } from '@/services/auth';
import type { ForgotPasswordRequest, ForgotPasswordResponse } from '@/interface/auth_types';

export const useForgotPasswordMutation = () => {
  return useMutation<ForgotPasswordResponse, Error, ForgotPasswordRequest>({
    mutationFn: (data: ForgotPasswordRequest) => forgotPassword(data),
  });
};
