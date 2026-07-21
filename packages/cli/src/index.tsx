import { black, createCliRenderer } from "@opentui/core";
import { createRoot } from "@opentui/react";
import { Header } from "./components/header";
import { InputBar } from "./components/inputbar";
import { ToastProvider } from "./providers/toast";
import { KeyboardLayerProvider } from "./providers/keyboard-layer";
import { DialogProvider } from "./providers/dialog";
import { DialogSearchList } from "./components/dialog-search-list";
import { ThemeProvider, useTheme } from "./providers/theme";

function ThemedRoot(){
  const {colors} = useTheme();

  return(
     <box 
      alignItems="center"
      flexDirection="column"
      justifyContent="center"
      backgroundColor={colors.background}
      width="100%"
      height="100%"
      gap={2}
      >    
        <Header />
        <box width="100%" maxWidth="100%" paddingX={3}> 
          <InputBar onSubmit={() => {}} 
          />
        </box>
    </box>
  )
}


function App() {
  return (
    <KeyboardLayerProvider>
      <ThemeProvider>
        <DialogProvider>
          <ToastProvider>
            <ThemedRoot/>
          </ToastProvider>
        </DialogProvider>
      </ThemeProvider>
    </KeyboardLayerProvider>
  );
}

const renderer = await createCliRenderer({
  targetFps: 60,
  exitOnCtrlC: false,
});
createRoot(renderer).render(<App />);
