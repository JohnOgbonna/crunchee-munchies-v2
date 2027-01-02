'use client';

import { FaInstagram, FaTiktok } from "react-icons/fa";
import { connectContent, SocialNetworkId } from "@/app/data/connectContent";
import Reveal from "../reveal";
import { InstagramIFrame } from "./instagramiFrame";
import TikTokEmbed from "./tikTokiFrame";

// The icon and embedded feed that go with each network in connectContent
const networkParts: Record<SocialNetworkId, { Icon: typeof FaInstagram; Feed: React.ComponentType }> = {
    instagram: { Icon: FaInstagram, Feed: InstagramIFrame },
    tikTok: { Icon: FaTiktok, Feed: TikTokEmbed },
};

export default function SocialMediaSection() {
    const { header, description, networks } = connectContent.socialMedia;

    return (
        <section className="px-5 pt-14 md:px-8 md:pt-20 max-w-[1200px] mx-auto">
            <Reveal y={24}>
                <h2 className="font-extrabold tracking-tight text-ink text-3xl md:text-4xl">{header}</h2>
                <p className="mt-2 text-lg">{description}</p>
            </Reveal>
            <div className="mt-6 md:mt-8 grid md:grid-cols-2 gap-4 md:gap-5">
                {networks.map(({ id, name, link, followLabel }, index) => {
                    const { Icon, Feed } = networkParts[id];
                    return (
                        <Reveal key={id} y={40} order={index} className="min-w-0 p-4 md:p-6 rounded-2xl bg-sand">
                            <div className="mb-4 flex items-center justify-between gap-3 text-ink">
                                <h3 className="flex items-center gap-2.5 text-xl font-bold">
                                    <Icon size={24} aria-hidden="true" />
                                    {name}
                                </h3>
                                <a href={link} target="_blank" rel="noopener noreferrer" aria-label={`${followLabel} on ${name}`} className="px-5 py-2.5 rounded-full text-sm font-bold text-paper bg-action hover:bg-action-hover transition-colors">
                                    {followLabel}
                                </a>
                            </div>
                            <div className="h-[420px] rounded-xl overflow-y-auto overflow-x-hidden bg-white">
                                <Feed />
                            </div>
                        </Reveal>
                    );
                })}
            </div>
        </section>
    );
}
