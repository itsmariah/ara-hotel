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
    privacyEmail: "",
    // Atualize ao mudar a política de privacidade (src/messages/pt.json, PrivacyPage).
    privacyUpdatedAt: "2026-12-09",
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
    // Para esconder uma categoria, apague o bloco. Números sem aspas (ex.: priceFrom: 1800, areaM2: 42).
    // seaView e bathtub ligam "Vista para o mar" e "Banheira" na página da categoria.
    categories: [
      { key: "garden", slug: "suite-jardim", priceFrom: "", areaM2: "", maxGuests: "", bed: "", seaView: false, bathtub: false },
      { key: "ocean", slug: "suite-mar", priceFrom: "", areaM2: "", maxGuests: "", bed: "", seaView: true, bathtub: true },
      { key: "villa", slug: "villa", priceFrom: "", areaM2: "", maxGuests: "", bed: "", seaView: false, bathtub: false },
    ],
  },

  // Lista "Em todas as suítes". true = aparece.
  amenities: {
    linenBed: true,
    breakfastIncluded: false,
    wifi: true,
    airConditioning: true,
    petFriendly: false,
    accessibleSuite: false,
  },

  // enabled: false esconde a experiência. Os outros campos formam a linha de informação.
  experiences: {
    jangada: { enabled: true, duration: "", condition: "" },
    cliffWalk: { enabled: true, duration: "", level: "" },
    spa: { enabled: true, schedule: "" },
    yoga: { enabled: true, schedule: "" },
    picnic: { enabled: true, condition: "" },
    poolSunset: { enabled: true },
  },

  arrival: {
    airport: "",
    airportDistance: "",
    carInstructions: "",
    transfer: false,
    parking: false,
  },

  booking: {
    engineUrl: "",
    checkIn: "",
    checkOut: "",
    cancellationPolicy: "",
    childrenPolicy: "",
    petsPolicy: "",
  },

  restaurant: {
    // Nome de exemplo aprovado para o portfólio. Troque ou deixe vazio para mostrar só "Restaurante".
    name: "Moquém",
    hours: "",
    openToNonGuests: false,
    breakfastHours: "",
    barHours: "",
    // Seção "Mesa no deck" (jantar a dois, com reserva) na página de Gastronomia.
    deckDinner: true,
  },

  // Respostas das perguntas frequentes (Contato). Vazia: a pergunta não aparece.
  // Check-in, crianças, pets e cancelamento vêm de booking.
  faq: {
    breakfast: "",
    accessibility: "",
    transfer: "",
  },
};

export const hotelConfig = hotelSchema.parse(hotel);
