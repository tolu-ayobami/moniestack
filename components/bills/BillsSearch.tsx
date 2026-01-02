
import { billCategories } from "@/utils/bills";

export const searchableBills = [
  ...billCategories.dataAirtime.map(item => ({
    ...item,
    category: "data&airtime",
  })),
  ...billCategories.tv.map(item => ({
    ...item,
    category: "tv",
  })),
  ...billCategories.electricity.map(item => ({
    ...item,
    category: "electricity",
  })),
];
