import { Outlet, useLocation, useNavigate } from "react-router";
import { useKeyboard } from "@opentui/react";

import { ToastProvider } from "../providers/toast";
import { DialogProvider, useDialog } from "../providers/dialog";
import {KeyboardLayerProvider,useKeyboardLayer} from "../providers/keyboard-layer";
import { ThemeProvider } from "../providers/theme";
import { ThemedRoot } from "./themed-roots";

function RootLayoutInner() {
  const navigate = useNavigate();
  const location = useLocation();
  const dialog = useDialog();


 return (
    <ThemedRoot>
      <Outlet />
    </ThemedRoot>
  );
}

export function RootLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  useKeyboard((key) => {
    if (key.name === "escape" ) {
        if (location.pathname !== "/") {
            navigate("/");
        }
    }
});
  return (
    <ThemeProvider>
      <ToastProvider>
        <KeyboardLayerProvider>
          <DialogProvider>
            <RootLayoutInner />
          </DialogProvider>
        </KeyboardLayerProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}