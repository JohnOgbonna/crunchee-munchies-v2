import { siteInfo } from "./siteInfo";

export type SocialNetworkId = "instagram" | "tikTok";

export const connectContent = {
    eyebrow: "Connect",
    title: "Connect With Us",
    description: "Questions, big orders, or just want to say hi? We'd love to hear from you.",
    socialMedia: {
        header: "Follow along",
        description: "See what we're making and where we'll be next.",
        networks: [
            {
                id: "instagram" as SocialNetworkId,
                name: "Instagram",
                followLabel: "Follow",
                link: siteInfo.instagram,
            },
            {
                id: "tikTok" as SocialNetworkId,
                name: "TikTok",
                followLabel: "Follow",
                link: siteInfo.tikTok,
            },
        ],
    },
    contactForm: {
        header: "Send Us a Message",
        description: "Send us a message here and we will get back to you as soon as possible!",
        optionalLabel: "(optional)",
        sendLabel: "Send message",
        sendingLabel: "Sending...",
        failedMessage: "Your message didn't send. Please try again.",
        sentTitle: (name: string) => `Thank you, ${name}!`,
        sentMessage: (contact: string) => `We got your message and we'll get back to you at ${contact} as soon as we can.`,
        sendAnotherLabel: "Send another message",
    },
    email: {
        header: "Or email us",
    },
};
