import { ThemeDialogContent } from "../dialogs";
import type { Command } from "./types";
export const COMMANDS: Command[]= [
    {
        name: "new",
        description: "Start a new convo",
        value: "/new",
        action(ctx) {
            ctx.toast.show({ message: "Starting a new conversation...", });
        },
    },
    {
        name: "agents",
        description: "Swich agents",
        value: "/agents",
        action(ctx) {
            ctx.dialog.open({
                title: "Select Mode",
                children: <text>"Agent Selection coming soon ..."</text>
            })
        },
    },
    {
        name: "theme",
        description: "Change color theme",
        value: "/theme",
         action(ctx) {
            ctx.dialog.open({
                title: "Select theme",
                children: <ThemeDialogContent/>
            })
        },
    },
    {
        name: "sessions",
        description: "Browse past sessions",
        value: "/sessions",
         action(ctx) {
            ctx.toast.show({ message: "Loading sessions...", });
        },
    },
    {
        name: "models",
        description: "Select AI model for generation",
        value: "/models",
         action(ctx) {
            ctx.dialog.open({
                title: "Select Mode",
                children: <text>"Model Selection coming soon ..."</text> });
            },
            },
    {
        name: "login",
        description: "Sign in to your account",
        value: "/login",
         action(ctx) {
            ctx.toast.show({ message: "Opening browser to sign in... ", });
        },
    },
    {
        name: "logout",
        description: "Sign out of your account",
        value: "/logout",
         action(ctx) {
            ctx.toast.show({ message: "Logging you out...", });
        },
    },
    {
        name: "upgrade",
        description: "Buy more credit",
        value: "/upgrade",
         action(ctx) {
            ctx.toast.show({ message: "Opening credits checkout...", });
        },
    },
    {
        name: "usage",
        description: "Know your balance",
        value: "/usage",
         action(ctx) {
            ctx.toast.show({ message: "Opening billing portal...", });
        },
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