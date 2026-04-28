import type { ImageSourcePropType } from "react-native";

export type PropertyType = "residencia" | "estadia";

export interface Property {
  id: number;
  name: string;
  city: string;
  type: PropertyType;
  creditsPerDay: number;
  img: ImageSourcePropType;
}

export const USER = {
  name: "Ana",
  email: "ana@morable.com.br",
  avatar: require("../assets/images/avatar-ana.jpg") as ImageSourcePropType,
};

export const PLAN = {
  name: "Confort",
  rechargePerMonth: 9000,
  balance: 1700,
  renewalDate: "01/05/2026",
};

export const PROPERTIES: Property[] = [
  {
    id: 1,
    name: "Apt. Jardins",
    city: "São Paulo",
    type: "residencia",
    creditsPerDay: 80,
    img: require("../assets/images/properties/apt-jardins.jpg"),
  },
  {
    id: 2,
    name: "Casa Ipanema",
    city: "Rio de Janeiro",
    type: "estadia",
    creditsPerDay: 140,
    img: require("../assets/images/properties/casa-ipanema.jpg"),
  },
];

export const WISHLIST: Property[] = [
  {
    id: 3,
    name: "Studio Pinheiros",
    city: "São Paulo",
    type: "residencia",
    creditsPerDay: 60,
    img: require("../assets/images/properties/studio-pinheiros.jpg"),
  },
  {
    id: 4,
    name: "Cobertura Leblon",
    city: "Rio de Janeiro",
    type: "estadia",
    creditsPerDay: 220,
    img: require("../assets/images/properties/cobertura-leblon.jpg"),
  },
  {
    id: 5,
    name: "Flat Itaim",
    city: "São Paulo",
    type: "residencia",
    creditsPerDay: 95,
    img: require("../assets/images/properties/flat-itaim.jpg"),
  },
];

export interface PlanOption {
  name: string;
  credits: number;
  pricePerMonth: number;
  features: string[];
  highlight?: boolean;
}

export const PLAN_OPTIONS: PlanOption[] = [
  {
    name: "Essencial",
    credits: 4500,
    pricePerMonth: 1290,
    features: [
      "1 imóvel residência",
      "Suporte por mensagem",
      "Reservas com até 7 dias",
    ],
  },
  {
    name: "Confort",
    credits: 9000,
    pricePerMonth: 2490,
    highlight: true,
    features: [
      "Até 2 imóveis residência",
      "Estadias em qualquer cidade",
      "Concierge dedicado",
      "Reservas com até 30 dias",
    ],
  },
  {
    name: "Signature",
    credits: 18000,
    pricePerMonth: 4690,
    features: [
      "Imóveis ilimitados",
      "Coberturas e mansões",
      "Concierge 24h",
      "Reservas com até 90 dias",
    ],
  },
];
