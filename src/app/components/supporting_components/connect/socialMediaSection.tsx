'use client';

import { connectContent, SocialNetworkId } from "@/app/data/connectContent";
import InstagramIcon from "../icons/instagram";
import TikTokIcon from "../icons/tikTok";
import { InstagramIFrame } from "./instagramiFrame";
import TikTokEmbed from "./tikTokiFrame";
import { motion } from "framer-motion";
import { slideIn } from "@/app/data/ui";
import Link from "next/link";

// The icon and embedded feed that go with each network in connectContent
const networkParts: Record<SocialNetworkId, { Icon: typeof InstagramIcon; Feed: React.ComponentType }> = {
    instagram: { Icon: InstagramIcon, Feed: InstagramIFrame },
    tikTok: { Icon: TikTokIcon, Feed: TikTokEmbed },
};

export default function SocialMediaSection() {
    return (
        <section>
            <motion.h2 className="text-2xl font-bold text-center mb-4 underline"
                {...slideIn({ delay: 1, once: true })}
            >
                {connectContent.socialMedia.header}
            </motion.h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {connectContent.socialMedia.networks.map((network) => {
                    const { Icon, Feed } = networkParts[network.id];
                    return <div
                        key={network.id}
                        className="p-4 border rounded-lg shadow-md flex flex-col items-center space-y-2"
                    >
                        <div className="flex items-center space-x-2">
                            <Icon size={24} />
                            <h3 className="text-lg font-semibold">{network.name}</h3>
                        </div>
                        <Link
                            href={network.link}
                            target="_blank"
                            className="text-primary hover:underline text-blue-600 underline italic"
                        >
                            {network.description}
                        </Link>
                        <Feed />
                    </div>;
                })}
            </div>
        </section>
    )
}