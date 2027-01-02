import Image from "next/image";
import Link from "next/link";
import Reveal, { MotionSettings } from "../components/supporting_components/reveal";
import { aboutUsContent } from "../data/aboutUsContent";
import type { AboutUsSection, BasicListSection, BasicQuoteSection, HeroSection, TopicSection } from "../typesAndInterfaces/aboutTypes";

const container = "px-5 md:px-8 max-w-[1200px] mx-auto";
const heading = "font-extrabold tracking-tight text-3xl md:text-4xl";

export default function AboutUs() {
    const { sections, closingLink } = aboutUsContent;

    return (
        <div className="text-slate-700">
            <MotionSettings>
                {sections.map((section) => <SectionRenderer key={section.title} section={section} />)}
                <Reveal y={24} className={`${container} pt-12 md:pt-16 text-center`}>
                    <Link href={closingLink.href} className="inline-block px-9 py-4 text-lg font-bold rounded-full text-white bg-navy hover:bg-slate-700 transition-colors">
                        {closingLink.label}
                    </Link>
                </Reveal>
            </MotionSettings>
        </div>
    );
}

// Each section's type in aboutUsContent picks how it's drawn
const SectionRenderer = ({ section }: { section: AboutUsSection }) => {
    switch (section.type) {
        case "hero":
            return <Hero section={section} />;
        case "topic":
            return <Topic section={section} />;
        case "basicList":
            return section.layout === "columns" ? <ListColumns section={section} /> : <ListRows section={section} />;
        case "basicQuote":
            return <Quote section={section} />;
    }
};

const Hero = ({ section }: { section: HeroSection }) => (
    <section className="bg-sand overflow-hidden">
        <div className={`${container} pt-10 pb-12 md:py-16 flex flex-col md:flex-row items-center justify-between gap-10`}>
            <div className="md:max-w-[560px]">
                <Reveal y={24}>
                    <p className="text-sm font-semibold text-toast">{aboutUsContent.title}</p>
                    <h1 className="mt-3 font-extrabold tracking-tight text-navy text-[2.25rem] leading-[1.1] lg:text-[3.25rem] lg:leading-[1.08]">{section.quote}</h1>
                </Reveal>
                <Reveal y={24} order={2}>
                    <p className="mt-5 text-lg leading-relaxed">{section.description}</p>
                </Reveal>
            </div>
            <div className="relative flex-none w-[320px] h-[320px] lg:w-[440px] lg:h-[440px]">
                <div className="absolute inset-0 rounded-full bg-apricot" aria-hidden="true" />
                <Reveal y={60} order={1} className="absolute inset-4 lg:inset-6">
                    <Image src={section.image} alt={section.title} fill priority sizes="(min-width: 1024px) 440px, 320px" className="object-contain drop-shadow-xl" />
                </Reveal>
            </div>
        </div>
    </section>
);

const Quote = ({ section }: { section: BasicQuoteSection }) => (
    <section className="bg-navy text-white overflow-hidden">
        <div className={`${container} py-14 md:py-20 grid md:grid-cols-2 items-center gap-8 md:gap-14`}>
            <Reveal x={-60} className="relative aspect-[4/3] rounded-2xl overflow-hidden">
                <Image src={section.image.src} alt={section.image.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
            </Reveal>
            <Reveal x={60} order={1}>
                <h2 className={heading}>{section.title}</h2>
                <p className="mt-4 text-xl md:text-2xl leading-relaxed md:leading-relaxed text-sand">{section.description}</p>
            </Reveal>
        </div>
    </section>
);

const Topic = ({ section }: { section: TopicSection }) => (
    <section className={`${container} py-14 md:py-20`}>
        <Reveal y={24}>
            <h2 className={`${heading} text-navy`}>{section.title}</h2>
            <p className="mt-2 text-lg">{section.description}</p>
        </Reveal>
        <div className="mt-6 md:mt-8 grid md:grid-cols-3 gap-4 md:gap-5">
            {section.subSections.map((item, index) => (
                <Reveal key={item.title} y={50} order={index} lift>
                    <Link href={item.link} className="group h-full flex md:flex-col items-center md:items-stretch gap-4 md:gap-5 p-4 md:p-6 rounded-2xl bg-sand hover:bg-peach transition-colors">
                        <div className="relative flex-none w-24 h-32 md:w-full md:h-[200px]">
                            <Image src={item.image} alt="" fill sizes="(min-width: 768px) 33vw, 96px" className="object-contain transition-transform duration-300 group-hover:scale-105" />
                        </div>
                        <div>
                            <h3 className="text-lg md:text-xl font-bold text-navy leading-snug">{item.title}</h3>
                            <p className="mt-1.5 leading-relaxed">{item.description}</p>
                        </div>
                    </Link>
                </Reveal>
            ))}
        </div>
    </section>
);

const ListColumns = ({ section }: { section: BasicListSection }) => (
    <section className="bg-sand">
        <div className={`${container} py-14 md:py-20`}>
            <Reveal y={24}>
                <h2 className={`${heading} text-navy`}>{section.title}</h2>
                <p className="mt-2 text-lg">{section.description}</p>
            </Reveal>
            <ul className="mt-8 md:mt-10 grid md:grid-cols-3 gap-8 md:gap-10">
                {section.listItems.map((item, index) => (
                    <Reveal as="li" key={item.title} y={40} order={index} className="border-t-4 border-apricot pt-4">
                        <h3 className="text-xl font-bold text-navy">{item.title}</h3>
                        <p className="mt-2 leading-relaxed">{item.description}</p>
                    </Reveal>
                ))}
            </ul>
            <EndMessage>{section.endMessage}</EndMessage>
        </div>
    </section>
);

const ListRows = ({ section }: { section: BasicListSection }) => (
    <section className={`${container} pt-14 md:pt-20 overflow-hidden`}>
        <Reveal y={24}>
            <h2 className={`${heading} text-navy`}>{section.title}</h2>
            <p className="mt-2 text-lg">{section.description}</p>
        </Reveal>
        <ul className="mt-6 md:mt-8 divide-y divide-navy/20 border-y border-navy/20">
            {section.listItems.map((item, index) => (
                <Reveal as="li" key={item.title} x={50} order={index} className="py-6 grid md:grid-cols-[2fr_3fr] gap-2 md:gap-10">
                    <h3 className="text-xl font-bold text-navy">{item.title}</h3>
                    <p className="leading-relaxed">{item.description}</p>
                </Reveal>
            ))}
        </ul>
        <EndMessage>{section.endMessage}</EndMessage>
    </section>
);

const EndMessage = ({ children }: { children: string }) => (
    <Reveal y={24}>
        <p className="mt-10 md:mt-12 text-center text-xl md:text-2xl font-bold text-toast">{children}</p>
    </Reveal>
);
