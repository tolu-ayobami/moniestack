// hooks/useResetPasswordMutation.ts
import { useMutation } from '@tanstack/react-query';
import { resetPassword } from '@/services/auth';
import type { ResetPasswordRequest, ResetPasswordResponse } from '@/interface/auth_types';

export const useResetPasswordMutation = () => {
  return useMutation<ResetPasswordResponse, Error, ResetPasswordRequest>({
    mutationFn: (data) => resetPassword(data),
  });
};
