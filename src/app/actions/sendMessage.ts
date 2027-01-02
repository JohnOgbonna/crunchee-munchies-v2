'use server';

import { contactSchema, formData, plainPhoneNumber } from "../data/contactFormFields";

const LAMBDA_ENDPOINT = process.env.NEXT_LAMBDA_MESSAGE_URL as string;
const SECRET_ACCESS_KEY = process.env.NEXT_API_SECRET_ACCESS_KEY as string;

export async function sendMessage(data: formData): Promise<{ error?: string; message?: string }> {
    // The browser's checks can be skipped, so check the message again here
    const checked = contactSchema.safeParse(data);
    if (!checked.success) return { error: checked.error.issues[0].message };

    try {
        const response = await fetch(LAMBDA_ENDPOINT, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "X-Secret-Access-Key": SECRET_ACCESS_KEY,
            },
            // Optional answers left blank aren't sent
            body: JSON.stringify({
                ...checked.data,
                lastName: checked.data.lastName || undefined,
                phone: checked.data.phone ? plainPhoneNumber(checked.data.phone) : undefined,
            }),
        });
        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`Server error: ${errorText}`);
        }
        return await response.json();

    } catch (error) {
        console.error("Error sending customer inquiry:", error);
        return { error: "Failed to send message. Please try again." };
    }
}
