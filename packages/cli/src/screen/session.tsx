import { SessionShell } from "../components/session-shell";
import { useTheme } from "../providers/theme";

export function Session(){
 return<SessionShell onSubmit={() => {}} inputDisabled loading/>
};