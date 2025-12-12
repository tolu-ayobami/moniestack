import { useMutation } from "@tanstack/react-query";
import api from "@/libs/axios"; 
import { API_ROUTES } from "@/libs/api-routes";
import { ResetPasswordFormData  } from "./schema";


export const useresetMutation = () => {
  return useMutation({
    mutationFn: async (data: ResetPasswordFormData ) => {
      const res = await api.post(API_ROUTES.auth.resetPassword, data);
      return res.data;
    },
  });
};
