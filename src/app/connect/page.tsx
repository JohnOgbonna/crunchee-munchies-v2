'use client';
import Link from 'next/link';
import { connectContent } from '../data/connectContent';
import { siteInfo } from '../data/siteInfo';
import EmailIcon from '../components/supporting_components/icons/email';
import SocialMediaSection from '../components/supporting_components/connect/socialMediaSection';
import ContactFormSection from '../components/supporting_components/connect/contactFormSection';
import {motion} from 'framer-motion';
import { slideIn } from "@/app/data/ui";

export default function Connect() {
  return (
    <div className="max-w-[1440px] mx-auto p-4 space-y-20 text-slate-700 pb-16">
      <motion.h1 className="text-3xl font-bold mb-4"
         {...slideIn()}

      >{connectContent.title}</motion.h1>
      {/* Social Media Section */}
     <SocialMediaSection />
      {/* Contact Form Section */}
     <ContactFormSection />
      {/* Email Section */}
      <section className="text-center">
        <h2 className="text-xl font-bold">{connectContent.email.header}</h2>
        <Link href={`mailto:${siteInfo.email}`} className="text-primary hover:underline flex items-center justify-center gap-2 mt-2">
          <EmailIcon size={24} />
          {siteInfo.email}
        </Link>
      </section>
    </div>
  );
}
