// hooks/useSignupMutation.ts
import { useMutation } from '@tanstack/react-query';
import {  SignupResponse, FormData  } from '@/interface/auth_types';
import { signup } from '@/services/auth';


export const useSignupMutation = () => {
  return useMutation<SignupResponse, Error, FormData>({
    mutationFn: (data: FormData) => signup(data),
  });
};

