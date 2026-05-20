export const BUSINESS_INFO = {
  name: "Doggone Good Heating & Cooling",
  phone: "(225) 263-3644",
  phoneLink: "tel:2252633644",
  email: "service@calldoggone.com",
  address: {
    street: "1234 Main St", // Placeholder or local Baton Rouge area
    city: "Baton Rouge",
    state: "LA",
    zip: "70802",
    country: "US"
  },
  rating: "4.9",
  reviewCount: "482",
  googleMapsLink: "https://maps.google.com/?cid=14923110775140816115",
  facebookLink: "https://www.facebook.com/DoggoneGoodHeatingAndCooling/?utm_source=chatgpt.com",
  instagramLink: "https://www.instagram.com/doggone_good_heating_cooling/?utm_source=chatgpt.com",
  websiteUrl: "https://www.calldoggone.com",
  license: "Licensed & Insured | LA Lic #62194" // standard trade license placeholder
};

export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  longDesc: string;
  href: string;
  iconName: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "ac-repair",
    title: "AC Repair",
    shortDesc: "Fast, reliable cooling diagnostics & repair to restore your comfort.",
    longDesc: "Is your air conditioner blowing warm air, making strange noises, or cycling on and off? Our expert, certified technicians diagnose and repair all major brands quickly and accurately, getting your home cool and comfortable again in no time.",
    href: "/services/ac-repair",
    iconName: "Wind"
  },
  {
    id: "installation",
    title: "AC Installation",
    shortDesc: "Premium, energy-efficient HVAC replacement with flexible financing.",
    longDesc: "When it's time to upgrade, trust Baton Rouge's premium HVAC installers. We help you choose the ideal system size for your home's layout, offering high-efficiency options that lower your utility bills and keep your indoor climate pristine for decades.",
    href: "/services/installation",
    iconName: "Cpu"
  },
  {
    id: "heating-repair",
    title: "Heating Repair",
    shortDesc: "Stay cozy in chilly weather with expert furnace diagnostics.",
    longDesc: "Don't let cold drafts ruin your winter comfort. We specialize in fast troubleshooting and heating system repair, ensuring your furnace, heat pump, or ductless system operates safely and effectively when the Louisiana temperatures drop.",
    href: "/services/heating-repair",
    iconName: "Flame"
  },
  {
    id: "furnace-services",
    title: "Furnace Services",
    shortDesc: "Comprehensive heating maintenance, adjustments, & safety checks.",
    longDesc: "Ensure your furnace runs cleanly and safely. Our full furnace services include regular carbon monoxide screening, heat exchanger inspections, burner cleaning, and mechanical tune-ups to extend system longevity and guarantee absolute winter safety.",
    href: "/services/furnace-services",
    iconName: "Thermometer"
  },
  {
    id: "maintenance",
    title: "Maintenance Plans",
    shortDesc: "Routine seasonal check-ups to optimize performance & lower bills.",
    longDesc: "Protect your investment with our Doggone Good Maintenance Agreement. Bi-annual inspections prevent up to 90% of sudden system failures, boost energy efficiency by up to 15%, and keep your manufacturer's warranties fully active.",
    href: "/maintenance-plans",
    iconName: "ShieldCheck"
  },
  {
    id: "emergency-hvac",
    title: "Emergency Services",
    shortDesc: "24/7 emergency dispatch for fast, urgent cooling and heating support.",
    longDesc: "HVAC failures don't stick to business hours. We offer fast 24/7 emergency repairs across Baton Rouge and surrounding areas. Our diagnostic trucks are fully stocked to fix most systems on the very first visit, day or night.",
    href: "/emergency-hvac",
    iconName: "AlertTriangle"
  }
];

export interface Testimonial {
  name: string;
  location: string;
  rating: number;
  text: string;
  date: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Brandon M.",
    location: "Baton Rouge, LA",
    rating: 5,
    text: "Doggone Good saved us! Our AC quit on a blistering Friday evening. They answered immediately and had a technician at our house in under an hour. Friendly, honest pricing, and got us cooling instantly. Highly recommend!",
    date: "2 weeks ago"
  },
  {
    name: "Sarah T.",
    location: "Denham Springs, LA",
    rating: 5,
    text: "Very professional from start to finish. They gave a clear, straightforward estimate for a complete system installation. The work was done cleanly and they left our home spotless. Outstanding service and staff!",
    date: "1 month ago"
  },
  {
    name: "Marcus L.",
    location: "Zachary, LA",
    rating: 5,
    text: "We signed up for their seasonal maintenance plan and it has already paid for itself. The tech found a small wiring issue that would have left us stranded later this summer. Extremely honest, reliable, and friendly company.",
    date: "3 weeks ago"
  },
  {
    name: "Emily R.",
    location: "Baton Rouge, LA",
    rating: 5,
    text: "It is hard to find contractors you can trust, but Doggone Good lives up to the name. They did not try to upsell me on a new system—they just fixed the issue quickly and explained exactly what went wrong. A+ rating!",
    date: "2 months ago"
  }
];

export interface LocationInfo {
  slug: string;
  city: string;
  zipcodes: string[];
  description: string;
}

export const LOCATIONS: LocationInfo[] = [
  {
    slug: "baton-rouge",
    city: "Baton Rouge",
    zipcodes: ["70801", "70802", "70806", "70808", "70809", "70810", "70815", "70816", "70817"],
    description: "As Baton Rouge's premier HVAC service provider, we keep local homes cool under the intense Louisiana sun and cozy through winter cold snaps with 24/7 fast-response emergency service."
  },
  {
    slug: "denham-springs",
    city: "Denham Springs",
    zipcodes: ["70706", "70726", "70727"],
    description: "Serving Denham Springs with top-tier cooling, heating, and preventive maintenance plans. We offer same-day diagnostics to restore your comfort quickly and affordably."
  },
  {
    slug: "zachary",
    city: "Zachary",
    zipcodes: ["70791"],
    description: "Providing high-efficiency AC installations, expert heater repairs, and emergency service to homes and families throughout the historic Zachary community."
  }
];

export interface FAQItem {
  question: string;
  answer: string;
}

export const FAQS: FAQItem[] = [
  {
    question: "How fast can you respond to an emergency HVAC call?",
    answer: "For emergency calls, we typically dispatch a certified technician to your Baton Rouge area home within 1 to 2 hours. Our trucks are fully stocked to perform immediate, same-day repairs on 90% of cooling and heating systems."
  },
  {
    question: "Do you offer free estimates on new systems?",
    answer: "Yes, we provide completely free, no-obligation estimates on all new AC installations and system replacements. We also offer flexible financing options to make home comfort upgrade accessible."
  },
  {
    question: "How often should my heating and cooling system be serviced?",
    answer: "We strongly recommend servicing your HVAC system twice a year: once in early spring for your air conditioner and once in autumn for your furnace. Routine service prevents up to 90% of sudden breakdowns and extends operational life."
  },
  {
    question: "What are the signs that my AC needs urgent repair?",
    answer: "Signs of trouble include blowing warm air, low air flow, strange squealing or grinding noises, frequent cycling, high indoor humidity, or an unexpected spike in your energy bills. Contact us immediately if you experience these."
  },
  {
    question: "Are your technicians licensed and insured?",
    answer: "Absolutely. All of our technicians are fully licensed, insured, background-checked, and highly trained to ensure the highest standards of safety, quality, and local building code compliance."
  }
];
