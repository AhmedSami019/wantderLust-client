import { createAuthClient } from "better-auth/react";
const serverUrl = process.env.SERVER_URL

export const authClient = createAuthClient({
    baseURL: serverUrl
})

export const { signIn, signUp, useSession } = createAuthClient()