
export interface NavigationItem {
    label: string;
    href: string;
}

export interface OfferingItem {
  name: string;
  description: string;
  image: ImageMetadata;
  category: string;
  price: number;
}

export interface DifferentiatorItem {
    title: string;
    description: string;
    icon: string;
}

export interface ScheduleItem {
    day: string;
    hours: string;
}

export interface Business {
    name: string;
    description: string;
    logo: string;
    favicon: string;

    navigation: NavigationItem[];

    hero: {
        description: string;
        image: string;
        images?: string[];
        buttonText: string;
        buttonLink: string;
    };

    offerings: {
        title: string;
        description: string;
        items: OfferingItem[];
    };

    differentiators: {
        title: string;
        items: DifferentiatorItem[];
    };

    about: {
        title: string;
        description: string;
        image: string;
        mission: string;
        vision: string;
    };

    location: {
        address: string;
        city: string;
        schedule: ScheduleItem[];
        mapUrl: string;
    };

    contact: {
        title: string;
        description: string;
        phone: string;
        email: string;
        whatsapp: string;
    };

    social: {
        facebook: string;
        instagram: string;
        tiktok: string;
    };

    footer: {
        copyright: string;
        description: string;
    };
}
