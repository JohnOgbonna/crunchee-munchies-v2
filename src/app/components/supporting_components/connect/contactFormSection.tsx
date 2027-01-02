'use client';

import { useEffect, useRef, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { FaEnvelope } from "react-icons/fa";
import { sendMessage } from "@/app/actions/sendMessage";
import { connectContent } from "@/app/data/connectContent";
import { ConnectFormFields, contactSchema, formData } from "@/app/data/contactFormFields";
import { siteInfo } from "@/app/data/siteInfo";
import Reveal from "../reveal";

const { contactForm, email } = connectContent;
const inputStyle = "mt-1.5 w-full px-4 py-3 rounded-xl border-2 border-navy/15 bg-white text-base text-navy outline-none focus:border-navy aria-[invalid=true]:border-red-700 transition-colors";

export default function ContactFormSection() {
    const [sentTo, setSentTo] = useState<formData | null>(null);
    const [sendError, setSendError] = useState("");
    const thanksRef = useRef<HTMLHeadingElement>(null);
    const {
        register,
        handleSubmit,
        watch,
        reset,
        formState: { errors, isSubmitting },
    } = useForm<formData>({
        resolver: zodResolver(contactSchema),
        defaultValues: { firstName: "", lastName: "", email: "", phone: "", message: "", preferedResponseType: "email" },
    });
    const wantsCall = watch("preferedResponseType") === "phone";

    useEffect(() => {
        if (sentTo) thanksRef.current?.focus();
    }, [sentTo]);

    const onSubmit = async (data: formData) => {
        setSendError("");
        try {
            const response = await sendMessage(data);
            if (response.error) return setSendError(response.error);
            // The email service confirms with a message, so without one it may not have been sent
            if (!response.message) return setSendError(contactForm.failedMessage);
            setSentTo(data);
            reset();
        } catch (error) {
            console.error("Message submission error:", error);
            setSendError(contactForm.failedMessage);
        }
    };

    return (
        <section id="contact_message" className="px-5 pt-10 md:px-8 md:pt-16 max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-[2fr_3fr] items-start gap-8 md:gap-10 lg:gap-16">
            <Reveal y={24}>
                <h2 className="font-extrabold tracking-tight text-navy text-3xl md:text-4xl">{contactForm.header}</h2>
                <p className="mt-3 text-lg leading-relaxed">{contactForm.description}</p>
                <div className="mt-6 pt-6 border-t border-navy/15">
                    <p className="font-bold text-navy">{email.header}</p>
                    <a href={`mailto:${siteInfo.email}`} className="mt-1 py-1 inline-flex items-center gap-2.5 max-w-full font-semibold text-toast underline underline-offset-4 hover:text-navy transition-colors">
                        <FaEnvelope className="flex-none" aria-hidden="true" />
                        <span className="min-w-0 break-words">{siteInfo.email}</span>
                    </a>
                </div>
            </Reveal>

            <Reveal y={40} order={1} className="p-5 md:p-8 rounded-2xl bg-sand">
                {sentTo ? (
                    <div className="py-10 text-center">
                        <h3 ref={thanksRef} tabIndex={-1} className="text-2xl md:text-3xl font-extrabold tracking-tight text-navy outline-none">{contactForm.sentTitle(sentTo.firstName)}</h3>
                        <p className="mt-3 text-lg leading-relaxed break-words">
                            {contactForm.sentMessage(sentTo.preferedResponseType === "phone" ? sentTo.phone! : sentTo.email)}
                        </p>
                        <button type="button" onClick={() => setSentTo(null)} className="mt-6 px-7 py-3.5 rounded-full font-bold text-white bg-navy hover:bg-slate-700 transition-colors">
                            {contactForm.sendAnotherLabel}
                        </button>
                    </div>
                ) : (
                    <form noValidate onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                        {Object.values(ConnectFormFields).map((field) => {
                            const error = errors[field.id]?.message;
                            const errorId = `${field.id}-error`;
                            const required = field.required || (field.id === "phone" && wantsCall);
                            const fullWidth = field.inputType === "textarea" || field.inputType === "radio";
                            const shared = { ...register(field.id), "aria-invalid": !!error, "aria-describedby": error ? errorId : undefined };
                            const errorMessage = error && <p id={errorId} role="alert" className="mt-1.5 text-sm font-semibold text-red-700">{error}</p>;

                            if (field.listOptions) return (
                                <fieldset key={field.id} className="min-w-0 lg:col-span-2">
                                    <legend className="font-bold text-navy">{field.display}</legend>
                                    <div className="mt-2 grid grid-cols-2 gap-2.5">
                                        {Object.values(field.listOptions).map((option) => (
                                            <label key={option.id} className="cursor-pointer">
                                                <input type="radio" value={option.value} {...register(field.id)} className="peer sr-only" />
                                                <span className="block px-4 py-3 rounded-xl border-2 border-navy/15 bg-white font-bold text-center text-navy transition-colors hover:border-navy peer-checked:bg-navy peer-checked:border-navy peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-toast peer-focus-visible:ring-offset-2">
                                                    {option.display}
                                                </span>
                                            </label>
                                        ))}
                                    </div>
                                    {errorMessage}
                                </fieldset>
                            );

                            return (
                                <div key={field.id} className={fullWidth ? "lg:col-span-2" : ""}>
                                    <label htmlFor={field.id} className="font-bold text-navy">
                                        {field.display}
                                        {!required && <span className="font-normal text-slate-700"> {contactForm.optionalLabel}</span>}
                                    </label>
                                    {field.inputType === "textarea"
                                        ? <textarea id={field.id} rows={5} className={`${inputStyle} block resize-y`} {...shared} />
                                        : <input id={field.id} type={field.inputType} autoComplete={field.autoComplete} className={inputStyle} {...shared} />}
                                    {errorMessage}
                                </div>
                            );
                        })}

                        <div className="lg:col-span-2">
                            {sendError && <p role="alert" className="mb-3 font-semibold text-red-700">{sendError}</p>}
                            <button type="submit" disabled={isSubmitting} className="w-full px-7 py-4 rounded-full text-lg font-bold text-white bg-navy hover:bg-slate-700 disabled:opacity-60 transition-colors">
                                {isSubmitting ? contactForm.sendingLabel : contactForm.sendLabel}
                            </button>
                        </div>
                    </form>
                )}
            </Reveal>
        </section>
    );
}
