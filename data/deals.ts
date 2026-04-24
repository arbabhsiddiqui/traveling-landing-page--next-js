import type { Deal } from "@/types";

export const deals: Deal[] = [
  {
    id: "early-bird",
    title: "Early Bird Explorer",
    discount: "25% OFF",
    expires: "Ends in 3 days",
    description: "Secure your trip now and enjoy premium rates on top destinations.",
    image: "https://images.unsplash.com/photo-1493558103817-58b2924bce98?auto=format&fit=crop&w=1200&q=80",
    badge: "Limited seats",
  },
  {
    id: "luxury-comfort",
    title: "Luxury Comfort Package",
    discount: "18% OFF",
    expires: "Available this week",
    description: "Elevate your next holiday with exclusive stays and VIP support.",
    image: "https://images.unsplash.com/photo-1517832207067-4db24a2ae47c?auto=format&fit=crop&w=1200&q=80",
    badge: "Featured",
  },
];
