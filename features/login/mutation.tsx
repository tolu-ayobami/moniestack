import { useMutation } from '@tanstack/react-query';
import { login } from '@/services/auth';
import type { LoginRequest, LoginResponse } from '@/interface/auth_types';

export const useLoginMutation = () => {
  return useMutation<LoginResponse, Error, LoginRequest >({
    mutationFn: (data: LoginRequest) => login(data),
  });
};
