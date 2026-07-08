import { TextAttributes } from "@opentui/core";

export function Statusbar(){
    return (
        <box flexDirection="row" gap={1} maxWidth="100%">
            <text fg="cyan">Build</text>
            <text attributes={TextAttributes.DIM} fg="gray"> 
               =❯</text>
            <text>mule-4.6</text>    
        </box>
    );
}