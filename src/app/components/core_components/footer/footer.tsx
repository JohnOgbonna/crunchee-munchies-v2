'use client';
import { usePathname } from "next/navigation";
import Link from "next/link";
import { FaInstagram, FaTiktok } from "react-icons/fa";
import Reveal from "../../supporting_components/reveal";
import { footerContent } from "@/app/data/footerContent";
import { navSections } from "@/app/data/structures";
import { siteInfo } from "@/app/data/siteInfo";

const { message, linksTitle, socialsTitle, rights } = footerContent;
const socials = [
    { name: "Instagram", href: siteInfo.instagram, Icon: FaInstagram },
    { name: "TikTok", href: siteInfo.tikTok, Icon: FaTiktok },
];

const Footer = () => {
    const pathname = usePathname();

    // Don't render footer on admin paths
    if (pathname.startsWith("/admin")) return null;

    return (
        <footer className="mt-14 md:mt-20 bg-sand text-copy">
            <div className="px-5 pt-12 pb-6 md:px-8 md:pt-16 max-w-[1200px] mx-auto">
                <div className="grid grid-cols-2 md:grid-cols-[2fr_1fr_auto] gap-x-6 gap-y-10 md:gap-x-12">
                    <Reveal y={24} className="col-span-2 md:col-span-1">
                        <p className="text-2xl md:text-3xl font-extrabold tracking-tight text-ink">{siteInfo.name}</p>
                        <p className="mt-2 text-lg">{siteInfo.tagline}</p>
                        <Link href={message.href} className="mt-6 inline-block px-7 py-3.5 rounded-full font-bold text-paper bg-action hover:bg-action-hover transition-colors">
                            {message.label}
                        </Link>
                    </Reveal>

                    <nav aria-label="Footer">
                        <h2 className="font-bold text-ink">{linksTitle}</h2>
                        <ul className="mt-2">
                            {Object.entries(navSections).map(([key, label]) => (
                                <li key={key}>
                                    <Link href={`/${key}`} className="inline-block py-1.5 underline-offset-4 hover:underline hover:text-toast transition-colors">{label}</Link>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <div>
                        <h2 className="font-bold text-ink">{socialsTitle}</h2>
                        <div className="mt-3 flex gap-3">
                            {socials.map(({ name, href, Icon }) => (
                                <a key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={name} className="p-3 rounded-full text-paper bg-action hover:bg-action-hover transition-colors">
                                    <Icon size={22} aria-hidden="true" />
                                </a>
                            ))}
                        </div>
                    </div>
                </div>

                <p className="mt-10 md:mt-14 pt-6 border-t border-ink/15 text-sm">
                    &copy; {new Date().getFullYear()} {siteInfo.name}. {rights}
                </p>
            </div>
        </footer>
    );
};

export default Footer;
