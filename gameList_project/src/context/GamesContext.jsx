import React from 'react';
import { createContext } from "react";

export const GamesDataContext = createContext()


const GamesContext = ({children}) => {
    const name = "Thor"
  return (
    
        <GamesDataContext.Provider value={name}>
            {children}
        </GamesDataContext.Provider>

      
    
  );
}

export default GamesContext;
