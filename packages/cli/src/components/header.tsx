import type { ReactNode } from "react";

interface HeaderProps {
    children?: ReactNode;
}

export function Header({ children }: HeaderProps){
    return(
        <box justifyContent="center" alignItems="center" width="100%" gap={1.5}>
            <box flexDirection="row" justifyContent="center" gap={0.5} alignItems="center">  
            <ascii-font font="tiny" text="Biruk" color="#a19b78" />
            <ascii-font font="tiny" text="code" /> 
            </box>
            {children}
        </box>
    );
};