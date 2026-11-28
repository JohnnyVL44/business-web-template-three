/** @type {import("../types/business").Business} */

export const business = {
    // Información general
    name: "Clínica Su Atención",
    description: "Descripción general del negocio.",
    logo: "https://img.icons8.com/?size=100&id=61238&format=png&color=FFFFFF",
    favicon: "https://img.icons8.com/?size=100&id=61238&format=png&color=FFFFFF",

    // Navegación
    navigation: [
        { label: "Inicio", href: "#inicio" },
        { label: "Productos", href: "#productos" },
        { label: "Ubicación", href: "#ubicacion" },
        { label: "Contacto", href: "#contacto" },
        { label: "Nosotros", href: "#nosotros" },
    ],

    // Hero
    hero: {
        description: "Calidad, atención y una experiencia pensada para ti.",
        image: "/images/hero/hero.jpg",

        images: [
            "https://images.pexels.com/photos/8460124/pexels-photo-8460124.jpeg",
            "https://images.pexels.com/photos/5622277/pexels-photo-5622277.jpeg",
            "https://images.pexels.com/photos/3952130/pexels-photo-3952130.jpeg",
        ],

        buttonText: "Contáctanos",
        buttonLink: "#contacto",
    },

    // Productos o servicios

    offerings: {
        title: "Nuestros productos y servicios",
        description: "Conoce lo que tenemos para ofrecerte.",
        items: [
            // {
            //     name: "",
            //     description: "",
            //     image: ,
            //     category: "",
            //     price: ,
            // }
        ],
    },


    // Diferenciadores
    differentiators: {
        title: "¿Por qué elegirnos?",
        items: [
            {
                title: "Calidad",
                description: "Comprometidos con la calidad.",
                icon: "award",
            },
            {
                title: "Experiencia",
                description: "Experiencia y atención profesional.",
                icon: "briefcase-business",
            },
            {
                title: "Confianza",
                description: "Tu satisfacción es nuestra prioridad.",
                icon: "shield-check",
            },
        ],
    },

    // Nosotros
    about: {
        title: "Conoce nuestro negocio",
        description: "Somos un negocio comprometido con ofrecer productos y servicios de calidad.",
        image: "https://images.pexels.com/photos/8460124/pexels-photo-8460124.jpeg",
        mission: "Ofrecer productos y servicios de calidad, satisfaciendo las necesidades de nuestros clientes mediante una atención cercana y profesional.",
        vision: "Ser un negocio reconocido por su calidad, compromiso y confianza, creciendo junto a nuestros clientes.",
    },

    // Ubicación e información
    location: {
        address: "Managua | Nicaragua",
        city: "MANAGUA | Nicaragua",
        schedule: [
            { day: "Lunes - Viernes", hours: "8:00 AM - 5:00 PM" },
            { day: "Sábado", hours: "8:00 AM - 12:00 PM" },
            { day: "Domingo", hours: "Cerrado" },
        ],
        mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3900.7616148164298!2d-86.26830677493763!3d12.128456438114803!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8f7155fad3d6a029%3A0x75678a2ac137ad90!2sRotonda%20Rub%C3%A9n%20Dar%C3%ADo%2C%20Duplicate%20%26%20Replaced%20Segment%2C%20Managua!5e0!3m2!1ses-419!2sni!4v1795811341178!5m2!1ses-419!2sni",
    },

    // Contacto
    contact: {
        title: "¿Necesitas más información?",
        description: "Estamos disponibles para atenderte.",
        phone: "+505 8888 8888",
        email: "suatencion@gmail.com",
        whatsapp: "50588888888",
    },

    // Redes sociales
    social: {
        facebook: "",
        instagram: "",
        tiktok: "",
    },

    // Footer
    footer: {
        copyright: "Todos los derechos reservados.",
        description: "Su Atención",
    },
};