import type { Command } from "./types";
export const COMMANDS: Command[]= [
    {
        name: "new",
        description: "Start a new convo",
        value: "/new",
    },
    {
        name: "agents",
        description: "Swich agents",
        value: "/agents",
    },
    {
        name: "theme",
        description: "Change color theme",
        value: "/theme",
    },
    {
        name: "sessions",
        description: "Browse past sessions",
        value: "/sessions",
    },
    {
        name: "models",
        description: "Select AI model for generation",
        value: "/models",
    },
    {
        name: "login",
        description: "Sign in to your account",
        value: "/login",
    },
    {
        name: "logout",
        description: "Sign out of your account",
        value: "/logout",
    },
    {
        name: "upgrade",
        description: "Buy more credit",
        value: "/upgrade",
    },
    {
        name: "usage",
        description: "Know your balance",
        value: "/usage",
    },
    {
        name: "exit",
        description: "Quit the application",
        value: "/exit",
        action: (ctx) => {
            ctx.exit();
        },
    },

];