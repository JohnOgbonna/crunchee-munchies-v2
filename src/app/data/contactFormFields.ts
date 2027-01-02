import { z } from "zod";
import { customerField } from "./customerFields";

// Each field's id is the name the form saves it under, so it has to match one in contactSchema
export const ConnectFormFields: {
    [Name in keyof formData]-?: customerField & { id: Name; autoComplete?: string }
} = {
    firstName: {
        id: 'firstName',
        display: 'First Name',
        autoComplete: 'given-name',
        required: true,
        inputType: 'text',
    },
    lastName: {
        id: 'lastName',
        display: 'Last Name',
        autoComplete: 'family-name',
        required: false,
        inputType: 'text',
    },
    email: {
        id: 'email',
        display: 'Email',
        required: true,
        inputType: 'email',
        autoComplete: 'email',
    },
    phone: {
        id: 'phone',
        display: 'Phone',
        required: false,
        inputType: 'tel',
        autoComplete: 'tel',
    },
    message: {
        id: 'message',
        display: 'What would you like to ask or tell us?',
        required: true,
        inputType: 'textarea',
    },
    preferedResponseType: {
        id: 'preferedResponseType',
        display: 'How would you prefer to be contacted?',
        required: true,
        inputType: 'radio',
        listOptions: {
            email: {
                id: 'emailOption',
                value: 'email', 
                display: 'Email',
                checkedByDefault: true,
                dependsOn: 'email'
            },
            phone: {
                id: 'phoneOption',
                value: 'phone',
                display: 'Phone',
                checkedByDefault: false,
                dependsOn: 'phone'
            }
        }
    }
}

// Takes a number written any way, such as "(403) 555-0123", down to its digits
export const plainPhoneNumber = (value: string) => value.replace(/[\s().-]/g, "");
const isPhoneNumber = (value: string) => /^\+?\d{10,14}$/.test(plainPhoneNumber(value));

// Checked in the form, and again on the server before the message is sent
export const contactSchema = z.object({
    firstName: z.string().trim().min(1, "Please enter your first name").max(100, "Please use 100 characters or fewer"),
    lastName: z.string().trim().max(100, "Please use 100 characters or fewer").optional(),
    email: z.string().trim().email("Please enter a valid email address"),
    phone: z.string().trim().optional(),
    message: z.string().trim().min(3, "Please enter a message").max(500, "Please keep your message to 500 characters"),
    preferedResponseType: z.enum(["email", "phone"]),
}).superRefine(({ phone, preferedResponseType }, ctx) => {
    const message = phone
        ? !isPhoneNumber(phone) && "Please enter a valid phone number"
        : preferedResponseType === "phone" && "Please enter your phone number so we can call you";
    if (message) ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["phone"], message });
});

export type formData = z.infer<typeof contactSchema>;
