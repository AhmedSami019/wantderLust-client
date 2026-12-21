import { jwtClient } from "better-auth/client/plugins";
import { createAuthClient } from "better-auth/react";
const serverUrl = process.env.SERVER_URL;

export const authClient = createAuthClient({
  baseURL: serverUrl,
  plugins: [jwtClient()],
});

export const { signIn, signUp, useSession } = createAuthClient();
