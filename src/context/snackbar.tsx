import * as React from 'react';

export interface SnackBar {
  message : string;
  setMessage : (messsage : string) => void;
}

export const SnackBarContext = React.createContext<SnackBar>({
  message: '',
  setMessage: () => {}
});