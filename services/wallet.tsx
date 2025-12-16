
import api from "@/libs/axios";

export const createPinApi = (pin: string) =>
  api.post("/wallet/create-pin", { pin });
