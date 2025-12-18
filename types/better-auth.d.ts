import "better-auth";

interface CustomUser {
    bio?: string;
    role: "user" | "admin";
}

declare module "better-auth" {
    interface User extends CustomUser{
    }
}