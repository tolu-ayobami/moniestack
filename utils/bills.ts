export const billCategories = {
  dataAirtime: [
    {
      id: "mtn",
      name: "MTN",
      icon: "/images/mtn.png",
    },
    {
      id: "airtel",
      name: "Airtel",
      icon: "/images/airtel.png",
    },
     {
      id: "glo",
      name: "Glo",
      icon: "/images/glo.png",
    },
  ],

  tv: [
    {
      id: "dstv",
      name: "DSTV",
      icon: "/images/dstv1.png",
    },
    {
      id: "startimes",
      name: "Startimes",
      icon: "/images/startimes1.png",
    },
    {
      id: "Gotv",
      name: "Gotv",
      icon: "/images/gotv.png",
    },
  ],

  electricity: [
    {
      id: "ikedc",
      name: "Ikeja Electric",
      icon: "/images/ikeja1.png",
    },
    {
      id: "aedc",
      name: "Abuja Electric",
      icon: "/images/aedc1.png",
    },
  ],
};




// utils/dataPlans.ts

export type DataPlan = {
  id: string;           // internal ID
  code: string;         // backend / telco code
  name: string;         // display name
  price: number;        // NGN
  validity: string;
  isActive: boolean;
};

export const dataPlansByProvider: Record<string, DataPlan[]> = {
  mtn: [

    {
      id: "mtn_100mb_1d",
      code: "MTN_100MB_1D",
      name: "100MB",
      price: 100,
      validity: "1 day",
      isActive: true,
    },
    {
      id: "mtn_500mb_7d",
      code: "MTN_500MB_7D",
      name: "500MB",
      price: 500,
      validity: "7 days",
      isActive: true,
    },
    {
      id: "mtn_1gb_30d",
      code: "MTN_1GB_30D",
      name: "1GB",
      price: 1000,
      validity: "30 days",
      isActive: true,
    },
    {
      id: "mtn_2gb_30d",
      code: "MTN_2GB_30D",
      name: "2GB",
      price: 2000,
      validity: "30 days",
      isActive: true,
    },
  ],

  airtel: [
    {
      id: "airtel_1gb_30d",
      code: "AIRTEL_1GB_30D",
      name: "1GB",
      price: 1000,
      validity: "30 days",
      isActive: true,
    },
    {
      id: "airtel_2gb_30d",
      code: "AIRTEL_2GB_30D",
      name: "2GB",
      price: 2000,
      validity: "30 days",
      isActive: false, // backend can disable
    },
  ],

  glo: [
    {
      id: "glo_1gb_7d",
      code: "GLO_1GB_7D",
      name: "1GB",
      price: 500,
      validity: "7 days",
      isActive: true,
    },
  ],
};
