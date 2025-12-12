import { useMutation } from "@tanstack/react-query";
import api from "@/libs/axios"; 
import { API_ROUTES } from "@/libs/api-routes";
import { FormData } from "./schema";

export const usechangePasswordMutation = () => {
  return useMutation({
    mutationFn: async (data: FormData) => {
      const res = await api.post(API_ROUTES.auth.changePassword, data);
      return res.data;
    },
  });
};
