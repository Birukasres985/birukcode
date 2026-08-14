import { cyan, type KeyBinding } from "@opentui/core";
import { useRef, useCallback,useEffect} from "react";
import { TextareaRenderable } from "@opentui/core";
import { useRenderer } from "@opentui/react";
import { Statusbar } from "./status-bar";
import { CommandMenu } from "./command-menu";
import { Command } from "./command-menu/types";
import { useCommandMenu } from "./command-menu/use-commandmenu";
import { useToast } from "../providers/toast";
import { useKeyboardLayer } from "../providers/keyboard-layer";
import { useDialog } from "../providers/dialog";
import { useTheme } from "../providers/theme";


type Props ={
    onSubmit: (text: string) => void;
    disabled?: boolean;
};

export const TEXTAREA_KEY_BINDINGS: KeyBinding[] = [
    { name: "return", action:"submit"},
    { name: "enter", action:"submit"},
    { name: "return",shift:true, action:"newline"},
    { name: "enter", shift:true, action:"newline"}

]

export function InputBar({ onSubmit, disabled = false}: Props){
    const textareaRef = useRef<TextareaRenderable>(null);
    const onSubmitRef = useRef<() => void>(() =>{});
    const renderer = useRenderer();
    const toast = useToast();
    const dialog = useDialog();
    const theme = useTheme();
    const { isTopLayer, setResponder} = useKeyboardLayer();

    const {
        showCommandMenu,
        commandQuery,
        selectedIndex,
        scrollRef,
        handleContentChange,
        resolveCommand,
        setSelectedIndex,
    } = useCommandMenu();

    const handleTextAreaContentChange = useCallback(() =>{
        const textarea = textareaRef.current;
        if(!textarea) return;

        handleContentChange(textarea.plainText);
    }, []);

    const handleSubmit = useCallback(() => {
        if (disabled) return;

        const textarea = textareaRef.current;
        if (!textarea) return;

        const text = textarea.plainText.trim();
        if (text.length === 0) return;

        onSubmit(text);
        textarea.setText("");
    }, [disabled, onSubmit])
    
    const handleCommand = useCallback(( 
        command: Command | undefined
    ) => {
            const textarea = textareaRef.current;
            if (!textarea || !command) return;

            textarea.setText("");

            if (command.action){
                command.action({
                  exit: () => renderer.destroy(), 
                  toast, 
                  dialog,
                });
            }else {
                textarea.insertText(command.value + " ");
            }
    },[renderer, toast]);

    const handleCommandExecute = useCallback((index: number) => {
        const command = resolveCommand(index);
        handleCommand(command);
    },
    [resolveCommand, handleCommand]);


    useEffect(() => {
        const textarea = textareaRef.current;
        if (!textarea) return;

        textarea.onSubmit = () => {
         console.log("🔥 TEXTAREA onSubmit FIRED");   
            onSubmitRef.current();
        };
    }, []);

    onSubmitRef.current = () => {
        if (disabled) return;

        if (showCommandMenu) {
            const command = resolveCommand(selectedIndex);
            handleCommand(command);
            return;
        }
        handleSubmit();
    };

    useEffect(() => {
        setResponder("base", () => {
            if (disabled) return false;

            const textarea = textareaRef.current;
            if (textarea && textarea.plainText.length > 0) {
                textarea.setText("");
                return true;
            }
            return false;
        })

        return () => setResponder("base", null); 
    }, [disabled, setResponder]);

    return(
        <box width="100%" justifyContent="center" alignItems="center"> 
            <box width="100%"
            >
                <box
                    position = "relative"
                    width="100%"
                    paddingX={2}
                    paddingY={1}
                    backgroundColor={theme.currentTheme.colors.dialogSurface}
                    gap={1}
                    >
                        {showCommandMenu && (
                            <box
                            position="absolute"
                            bottom="100%"
                            left={0}
                            width="100%"
                            backgroundColor="#1A1A24"
                            zIndex={10}
                            >
                                <CommandMenu 
                                query={commandQuery}
                                selectedIndex={selectedIndex}
                                scrollRef={scrollRef}
                                onSelect={setSelectedIndex}
                                onExecute={handleCommandExecute}
                                />
                            </box>
                        )}
                        <textarea 
                            ref={textareaRef}
                            focused={!disabled &&
                                 (isTopLayer("base") || isTopLayer ("command"))}
                            keyBindings={TEXTAREA_KEY_BINDINGS}
                            onContentChange={handleTextAreaContentChange}
                            placeholder={'what the fuck do u want today ...'}/>
                            <Statusbar/>
                </box>
            </box>
        </box>
    );
};