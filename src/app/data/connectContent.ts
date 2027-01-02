import { siteInfo } from "./siteInfo";

export type SocialNetworkId = "instagram" | "tikTok";

export const connectContent = {
    title: "Connect With Us",
    socialMedia: {
        header: "Connect With Us on Social Media!",
        networks: [
            {
                id: "instagram" as SocialNetworkId,
                name: "Instagram",
                description: "Follow us on Instagram!",
                link: siteInfo.instagram,
            },
            {
                id: "tikTok" as SocialNetworkId,
                name: "TikTok",
                description: "Follow us on TikTok!",
                link: siteInfo.tikTok,
            },
        ],
    },
    contactForm: {
        header: "Send Us a Message",
        description: "Send us a message here and we will get back to you as soon as possible!",
    },
    email: {
        header: "Or, Email Us!",
    },
};
