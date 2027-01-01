import { createContext } from "react";

interface SnackBar {
  setMessage: (message: string) => void;
}

export const SnackBarContext = createContext<SnackBar>({
  setMessage: () => {}
});
