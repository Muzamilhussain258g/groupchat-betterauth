import { betterAuth } from "better-auth";

export const configs = {
    mongodbUri: process.env.MONGODB_URI!,
    betterAuthSecret:process.env.BETTER_AUTH_SECRET!,
    betterAuthUrl:process.env.BETTER_AUTH_URL!
}