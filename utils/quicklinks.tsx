import {
  Smartphone, Globe, Lightbulb, Tv,
} from 'lucide-react';


export interface QuickLink {
  name: string;
  icon: React.ReactNode;
}

export const quickLinks: QuickLink[] = [
  { name: "Airtime", icon: <Smartphone className="text-orange-500" /> },
  { name: "Internet", icon: <Globe className="text-rose-500" /> },
  { name: "Electricity", icon: <Lightbulb className="text-indigo-600" /> },
  { name: "DSTV", icon: <Tv className="text-purple-500" /> },
];

