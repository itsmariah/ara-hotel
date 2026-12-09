import { hotelSchema, type HotelConfigInput } from "./schema";

/**
 * Dados do hotel. Preencha com os dados reais; nada aqui deve ser inventado.
 * Campo vazio ("") esconde o item correspondente no site.
 * O arquivo é validado ao iniciar: um valor em formato errado interrompe o build com a mensagem do campo.
 */
const hotel: HotelConfigInput = {
  name: "ARÁ",

  legal: {
    companyName: "",
    cnpj: "",
  },

  address: {
    street: "",
    city: "",
    state: "",
    postalCode: "",
    mapUrl: "",
  },

  contact: {
    phone: "",
    whatsapp: "",
    email: "",
    serviceHours: "",
    responseTime: "",
    instagram: "",
  },

  suites: {
    count: "",
    // Para esconder uma categoria, apague a linha. Preço em reais, só números (ex.: 1800).
    categories: [
      { key: "garden", slug: "suite-jardim", priceFrom: "" },
      { key: "ocean", slug: "suite-mar", priceFrom: "" },
      { key: "villa", slug: "villa", priceFrom: "" },
    ],
  },

  arrival: {
    airport: "",
    airportDistance: "",
  },

  booking: {
    engineUrl: "",
    checkIn: "",
    checkOut: "",
  },

  restaurant: {
    // Nome de exemplo aprovado para o portfólio. Troque ou deixe vazio para mostrar só "Restaurante".
    name: "Moquém",
  },
};

export const hotelConfig = hotelSchema.parse(hotel);
