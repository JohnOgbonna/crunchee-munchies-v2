import { Metadata } from "next";
import ContactFormSection from "../components/supporting_components/connect/contactFormSection";
import SocialMediaSection from "../components/supporting_components/connect/socialMediaSection";
import Reveal, { MotionSettings } from "../components/supporting_components/reveal";
import { connectContent } from "../data/connectContent";
import { siteInfo } from "../data/siteInfo";

const { eyebrow, title, description } = connectContent;

export const metadata: Metadata = { title: `${title} | ${siteInfo.name}`, description };

export default function Connect() {
    return (
        <div className="text-slate-700">
            <MotionSettings>
                <section className="bg-sand">
                    <div className="px-5 py-10 md:px-8 md:py-14 max-w-[1200px] mx-auto">
                        <Reveal y={24}>
                            <p className="text-sm font-semibold text-toast">{eyebrow}</p>
                            <h1 className="mt-3 font-extrabold tracking-tight text-navy text-[2.5rem] leading-[1.08] lg:text-6xl lg:leading-[1.05]">{title}</h1>
                            <p className="mt-4 text-lg leading-relaxed max-w-[600px]">{description}</p>
                        </Reveal>
                    </div>
                </section>
                <ContactFormSection />
                <SocialMediaSection />
            </MotionSettings>
        </div>
    );
}
