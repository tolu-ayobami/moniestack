import { useMutation } from "@tanstack/react-query";
import api from "@/libs/axios"; 
import { API_ROUTES } from "@/libs/api-routes";
import { ForgotPasswordFormData, forgotPasswordSchema } from "./schema";

export const useforgotMutation = () => {
  return useMutation({
    mutationFn: async (data: ForgotPasswordFormData) => {
      const res = await api.post(API_ROUTES.auth.forgotPassword, data);
      return res.data;
    },
  });
};
