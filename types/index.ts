export type TravelPackage = {
    id: string;
    title: string;
    description: string;
    duration: string;
    price: string;
    rating: number;
    image: string;
    location: string;
};

export type Deal = {
    id: string;
    title: string;
    discount: string;
    expires: string;
    description: string;
    image: string;
    badge: string;
};

export type Testimonial = {
    id: string;
    name: string;
    role: string;
    rating: number;
    quote: string;
    avatar: string;
};
