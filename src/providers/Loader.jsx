import { createContext, useContext } from "react";

/** True once the preloader has started leaving, so intro animations can begin. */
export const LoadedContext = createContext(false);
export const useLoaded = () => useContext(LoadedContext);
