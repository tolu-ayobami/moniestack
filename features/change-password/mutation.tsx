// hooks/useChangePasswordMutation.ts
import { useMutation } from '@tanstack/react-query';
import { changePassword } from '@/services/auth';
import type { ChangePasswordRequest, ChangePasswordResponse } from '@/interface/auth_types';

export const useChangePasswordMutation = () => {
  return useMutation<ChangePasswordResponse, Error, ChangePasswordRequest>({
    mutationFn: (data) => changePassword(data),
  });
};
