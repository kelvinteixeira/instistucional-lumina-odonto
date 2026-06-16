export const siteConfig = {
  name: "Lumina Odontologia",
  tagline: "Iluminando seu sorriso",
  description:
    "Clínica odontológica moderna em São Paulo. Estética dental, implantes, ortodontia e cuidado preventivo com tecnologia de ponta.",
  url: "https://luminaodontologia.com.br",
  phone: "(11) 3456-7890",
  whatsapp: "551134567890",
  email: "contato@luminaodontologia.com.br",
  address: {
    street: "Av. Paulista, 1000 — Bela Vista",
    city: "São Paulo — SP",
    zip: "01310-100",
  },
  hours: "Seg–Sex: 8h às 19h | Sáb: 8h às 13h",
} as const;

export const navLinks = [
  { label: "Início", href: "#inicio" },
  { label: "Sobre", href: "#sobre" },
  { label: "Serviços", href: "#servicos" },
  { label: "Galeria", href: "#galeria" },
  { label: "Localização", href: "#localizacao" },
  { label: "Contato", href: "#contato" },
] as const;

export const galleryPhotos = [
  {
    src: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=800&q=80",
    alt: "Consultório odontológico moderno e iluminado",
    span: "col-span-2 row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=800&q=80",
    alt: "Atendimento odontológico humanizado",
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=800&q=80",
    alt: "Equipe de dentistas especializados",
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://images.pexels.com/photos/3845819/pexels-photo-3845819.jpeg?auto=compress&cs=tinysrgb&w=800",
    alt: "Equipamentos odontológicos de última geração",
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://images.pexels.com/photos/6627536/pexels-photo-6627536.jpeg?auto=compress&cs=tinysrgb&w=800",
    alt: "Paciente sorrindo após tratamento",
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://images.pexels.com/photos/6502618/pexels-photo-6502618.jpeg?auto=compress&cs=tinysrgb&w=800",
    alt: "Recepção acolhedora da clínica",
    span: "col-span-2 row-span-1",
  },
] as const;

export const location = {
  lat: -23.564,
  lng: -46.652,
  mapEmbedUrl:
    "https://maps.google.com/maps?q=Av.+Paulista,+1000+-+Bela+Vista,+S%C3%A3o+Paulo+-+SP&t=&z=16&ie=UTF8&iwloc=&output=embed",
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=Av.+Paulista,+1000+-+Bela+Vista,+S%C3%A3o+Paulo+-+SP",
} as const;

export const services = [
  {
    icon: "sparkles" as const,
    title: "Estética Dental",
    description:
      "Clareamento, facetas e harmonização para um sorriso natural e radiante.",
  },
  {
    icon: "shield" as const,
    title: "Implantes",
    description:
      "Reabilitação oral com implantes de titânio e próteses de alta precisão.",
  },
  {
    icon: "smile" as const,
    title: "Ortodontia",
    description:
      "Aparelhos fixos, estéticos e alinhadores invisíveis para todas as idades.",
  },
  {
    icon: "heart" as const,
    title: "Prevenção",
    description:
      "Limpeza, check-ups e orientação para manter sua saúde bucal em dia.",
  },
  {
    icon: "zap" as const,
    title: "Endodontia",
    description:
      "Tratamento de canal com técnicas modernas, confortáveis e indolores.",
  },
  {
    icon: "baby" as const,
    title: "Odontopediatria",
    description:
      "Atendimento acolhedor para crianças, com foco em prevenção e hábitos saudáveis.",
  },
] as const;

export const features = [
  {
    title: "Tecnologia avançada",
    description: "Scanner intraoral 3D, radiografia digital e planejamento por software.",
  },
  {
    title: "Equipe especializada",
    description: "Profissionais experientes e em constante atualização científica.",
  },
  {
    title: "Ambiente acolhedor",
    description: "Clínica pensada para seu conforto, com atendimento humanizado.",
  },
  {
    title: "Planos flexíveis",
    description: "Aceitamos os principais convênios e oferecemos parcelamento facilitado.",
  },
] as const;

export const stats = [
  { value: "15+", label: "Anos de experiência" },
  { value: "8k+", label: "Pacientes atendidos" },
  { value: "98%", label: "Satisfação" },
  { value: "12", label: "Especialistas" },
] as const;
