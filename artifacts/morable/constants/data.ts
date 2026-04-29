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

export interface PlanV5 {
  name: string;
  credits: number | null;
  priceLabel: string | null;
  priceNum: number | null;
  ideal: string;
}

export const AVAILABLE_PLANS: PlanV5[] = [
  {
    name: "Basic",
    credits: 3000,
    priceLabel: "R$ 499",
    priceNum: 499,
    ideal:
      "Quando o essencial é o suficiente. Um imóvel, sem complicação, sem burocracia.",
  },
  {
    name: "Essential",
    credits: 5000,
    priceLabel: "R$ 799",
    priceNum: 799,
    ideal:
      "Estabilidade no dia a dia. Créditos para manter seu imóvel fixo com tranquilidade.",
  },
  {
    name: "Confort",
    credits: 9000,
    priceLabel: "R$ 1.499",
    priceNum: 1499,
    ideal:
      "Sua base garantida, com espaço para se mover. Dá pra estadiar sem abrir mão do seu imóvel.",
  },
  {
    name: "Premium",
    credits: 12000,
    priceLabel: "R$ 1.999",
    priceNum: 1999,
    ideal:
      "Mobilidade frequente sem abrir mão de casa. Libere seu imóvel quando viajar e cubra a estadia com os créditos.",
  },
  {
    name: "Elite",
    credits: 30000,
    priceLabel: "R$ 4.999",
    priceNum: 4999,
    ideal:
      "Mais de um lugar para chamar de seu. Residência fixa, estadias simultâneas — ou dois imóveis rodando ao mesmo tempo.",
  },
  {
    name: "Ultra",
    credits: 60000,
    priceLabel: "R$ 9.999",
    priceNum: 9999,
    ideal:
      "Sem endereço fixo por escolha. Múltiplos imóveis, cidades diferentes, total liberdade de movimento.",
  },
  {
    name: "Personalizado",
    credits: null,
    priceLabel: null,
    priceNum: null,
    ideal:
      "Seu estilo de vida não cabe num plano padrão. Monte exatamente o que você precisa.",
  },
];
