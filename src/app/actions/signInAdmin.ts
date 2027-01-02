'use server';

import { createHmac } from "crypto";
import { AuthFlowType, CognitoIdentityProviderClient, InitiateAuthCommand } from "@aws-sdk/client-cognito-identity-provider";
import { z } from "zod";
import { adminLoginContent } from "../data/adminContent";

const { errors } = adminLoginContent;
const client = new CognitoIdentityProviderClient({ region: "us-west-2" });
const signInSchema = z.object({ email: z.string().trim().min(1).max(200), password: z.string().min(1).max(256) });

// Cognito's name for each problem, and what to tell the person. An unknown email gets the same
// message as a wrong password, so the page doesn't reveal which emails have an account.
const errorMessages: Record<string, string> = {
    NotAuthorizedException: errors.wrongDetails,
    UserNotFoundException: errors.wrongDetails,
    TooManyRequestsException: errors.tooManyTries,
    LimitExceededException: errors.tooManyTries,
    PasswordResetRequiredException: errors.needsNewPassword,
};

export async function signInAdmin(details: { email: string; password: string }): Promise<{ token?: string; error?: string }> {
    const checked = signInSchema.safeParse(details);
    if (!checked.success) return { error: errors.wrongDetails };
    const { email, password } = checked.data;

    const clientId = process.env.NEXT_PUBLIC_COGNITO_CLIENT_ID as string;
    const clientSecret = process.env.NEXT_PUBLIC_COGNITO_CLIENT_SECRET as string;

    try {
        const { AuthenticationResult, ChallengeName } = await client.send(new InitiateAuthCommand({
            AuthFlow: AuthFlowType.USER_PASSWORD_AUTH,
            ClientId: clientId,
            AuthParameters: {
                USERNAME: email,
                PASSWORD: password,
                SECRET_HASH: createHmac("sha256", clientSecret).update(email + clientId).digest("base64"),
            },
        }));
        if (ChallengeName === "NEW_PASSWORD_REQUIRED") return { error: errors.needsNewPassword };
        if (!AuthenticationResult?.IdToken) throw new Error(`No token received (${ChallengeName ?? "no challenge"})`);
        return { token: AuthenticationResult.IdToken };
    } catch (error) {
        const { name, message } = error as Error;
        console.error("Admin sign in failed:", name, message);
        return { error: errorMessages[name] ?? errors.failed };
    }
}
