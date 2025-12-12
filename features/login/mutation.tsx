import { useMutation } from "@tanstack/react-query";
import api from "@/libs/axios"; 
import { API_ROUTES } from "@/libs/api-routes";
import { LoginInput } from "./schema";

export const useLoginMutation = () => {
  return useMutation({
    mutationFn: async (data: LoginInput) => {
      const res = await api.post(API_ROUTES.auth.signin, data);
      return res.data;
    },
  });
};
