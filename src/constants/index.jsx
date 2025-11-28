import { BotMessageSquare } from "lucide-react";
import { BatteryCharging } from "lucide-react";
import { Fingerprint } from "lucide-react";
import { ShieldHalf } from "lucide-react";
import { PlugZap } from "lucide-react";
import { GlobeLock } from "lucide-react";

import user1 from "../assets/profile-pictures/user1.jpg";
import user2 from "../assets/profile-pictures/user2.jpg";
import user3 from "../assets/profile-pictures/user3.jpg";
import user4 from "../assets/profile-pictures/user4.jpg";
import user5 from "../assets/profile-pictures/user5.jpg";
import user6 from "../assets/profile-pictures/user6.jpg";

export const navItems = [
  { id:'caracteristicas' ,label: "Caracteristicas", href: "#caracteristicas" },
  { id: 'workflow', label: "Workflow", href: "#workflow" },
  //{ id: 'testimonios', label: "Testimonios", href: "#testimonios" },
  { id: 'contacto', label: "Contacto", href: "#contacto" },
];

export const testimonials = [
  {
    user: "John Doe",
    company: "Stellar Solutions",
    image: user1,
    text: "I am extremely satisfied with the services provided. The team was responsive, professional, and delivered results beyond my expectations.",
  },
  {
    user: "Jane Smith",
    company: "Blue Horizon Technologies",
    image: user2,
    text: "I couldn't be happier with the outcome of our project. The team's creativity and problem-solving skills were instrumental in bringing our vision to life",
  },
  {
    user: "David Johnson",
    company: "Quantum Innovations",
    image: user3,
    text: "Working with this company was a pleasure. Their attention to detail and commitment to excellence are commendable. I would highly recommend them to anyone looking for top-notch service.",
  },
  {
    user: "Ronee Brown",
    company: "Fusion Dynamics",
    image: user4,
    text: "Working with the team at XYZ Company was a game-changer for our project. Their attention to detail and innovative solutions helped us achieve our goals faster than we thought possible. We are grateful for their expertise and professionalism!",
  },
  {
    user: "Michael Wilson",
    company: "Visionary Creations",
    image: user5,
    text: "I am amazed by the level of professionalism and dedication shown by the team. They were able to exceed our expectations and deliver outstanding results.",
  },
  {
    user: "Emily Davis",
    company: "Synergy Systems",
    image: user6,
    text: "The team went above and beyond to ensure our project was a success. Their expertise and dedication are unmatched. I look forward to working with them again in the future.",
  },
];

export const features = [
  {
    icon: <BotMessageSquare />,
    text: "Respuesta por mensajeria instantanea",
    description:
      "Nos caracterizamos por tener una respuesta a tu problema de la manera mas rapida posible.",
  },
  {
    icon: <Fingerprint />,
    text: "Servicio de diseño y construcción de sistemas y/o piezas de software 100% a la medida del cliente",
    description:
      "Desarrollamos soluciones de software personalizadas que se adaptan perfectamente a las necesidades y objetivos específicos de tu negocio, garantizando eficiencia y escalabilidad.",
  },
  {
    icon: <ShieldHalf />,
    text: "Implementacion y mantencion de servidores informaticos",
    description:
      "Ofrecemos servicios completos de implementación y mantenimiento de servidores informáticos, asegurando un rendimiento óptimo, seguridad robusta y disponibilidad continua para tu infraestructura tecnológica.",
  },
  {
    icon: <BatteryCharging />,
    text: "Servicio de asesoria informática en cada momentos del día",
    description:
      "Ofrecemos asesoría informática experta para optimizar tus sistemas, resolver problemas técnicos y mejorar la eficiencia operativa de tu empresa en todo momento.",
  },
  {
    icon: <PlugZap />,
    text: "Servicio de reparación, instalación y configuración de computadores",
    description:
      "El plan de mantenimiento preventivo informático implica inspecciones periódicas de hardware (limpieza, ventilación) y software (actualizaciones, parches, antivirus) para detectar fallas, optimizar rendimiento y evitar downtime.",
  },
  {
    icon: <GlobeLock />,
    text: "Servicio de instalción y configuración de redes informáticas",
    description:
      "Expertos en redes. diseñamos, instalamos y configuramos redes informáticas seguras y eficientes para hogares y empresas, asegurando conectividad óptima y protección de datos.",
  },
];

export const checklistItems = [
  {
    title: "Desarrollo de software a medida",
    description:
      "Desarrollo de software personalizado adaptado a las necesidades específicas de tu negocio.",
  },
  {
    title: "Soporte informatico 24/7",
    description:
      "Nuestro equipo de soporte está disponible las 24 horas del día, los 7 días de la semana para asistirte en cualquier momento.",
  },
  {
    title: "Implementacion y mantención de servidores",
    description:
      "Implementación y mantenimiento de servidores informáticos para garantizar un rendimiento óptimo.",
  },
  {
    title: "Asesoria experta en redes",
    description:
      "Asesoría experta en la instalación y configuración de redes informáticas seguras y eficientes.",
  },
];

export const pricingOptions = [
  {
    title: "Free",
    price: "$0",
    features: [
      "Private board sharing",
      "5 Gb Storage",
      "Web Analytics",
      "Private Mode",
    ],
  },
  {
    title: "Pro",
    price: "$10",
    features: [
      "Private board sharing",
      "10 Gb Storage",
      "Web Analytics (Advance)",
      "Private Mode",
    ],
  },
  {
    title: "Enterprise",
    price: "$200",
    features: [
      "Private board sharing",
      "Unlimited Storage",
      "High Performance Network",
      "Private Mode",
    ],
  },
];

export const resourcesLinks = [
  { href: "#", text: "Getting Started" },
  { href: "#", text: "Documentation" },
  { href: "#", text: "Tutorials" },
  { href: "#", text: "API Reference" },
  { href: "#", text: "Community Forums" },
];

export const platformLinks = [
  { href: "#", text: "Features" },
  { href: "#", text: "Supported Devices" },
  { href: "#", text: "System Requirements" },
  { href: "#", text: "Downloads" },
  { href: "#", text: "Release Notes" },
];

export const communityLinks = [
  { href: "#", text: "Events" },
  { href: "#", text: "Meetups" },
  { href: "#", text: "Conferences" },
  { href: "#", text: "Hackathons" },
  { href: "#", text: "Jobs" },
];
