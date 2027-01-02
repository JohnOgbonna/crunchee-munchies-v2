import { customerField } from "./customerFields";

export const ConnectFormFields: { [key: string]: customerField } = {
    firstName: {
        id: 'firstName',
        display: 'First Name',
        required: true,
        inputType: 'text',
    },
    lastName: {
        id: 'lastName',
        display: 'Last Name',
        required: false,
        inputType: 'text',
    },
    email: {
        id: 'email',
        display: 'Email',
        required: true,
        inputType: 'email',
    },
    phone: {
        id: 'phone',
        display: 'Phone',
        required: false,
        inputType: 'tel',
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

export interface formData {
    message: string;
    preferedResponseType: "email" | "phone";
    firstName: string;
    email: string;
    lastName?: string;
    phone?: string;
}
