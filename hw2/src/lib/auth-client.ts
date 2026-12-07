// https://better-auth.com/docs/authentication/github
import { createAuthClient } from "better-auth/client"
const authClient = createAuthClient()
const signIn = async () => {
    const data = await authClient.signIn.social({
        provider: "github"
    })
}