import { createCliRenderer } from "@opentui/core";
import { createRoot } from "@opentui/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { RootLayout } from "./layouts/root-layout";
import { Home } from "./screen/home";
import { NewSession } from "./screen/new-session";
import { useKeyboard } from "@opentui/react";
import { Session } from "./screen/session";
import { useEffect, useState } from "react";

const router = createMemoryRouter([
  {
    path: '/',
    element: <RootLayout/>,
    children: [
      { index: true, element: <Home /> },
      { path: 'sessions/new', element: <NewSession /> },
      { path: 'sessions/:id', element: <Session /> },
    ]
  }
]);

function App() {
  useKeyboard((key) => {
    if (key.name === "q" || (key.ctrl && key.name === "c")) {
      process.exit(0);
    }
  });

  return <RouterProvider router={router} />;
}

const renderer = await createCliRenderer({
  targetFps: 60,
  exitOnCtrlC: false,
});
createRoot(renderer).render(<App />);