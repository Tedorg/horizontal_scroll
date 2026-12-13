"use client";

import { createContext, useContext } from "react";

const ContentContext = createContext({ content: null, infoContent: null });

// Data is fetched on the server in app/layout.js and passed in as props.
export const ContentProvider = ({ content, infoContent, children }) => (
  <ContentContext.Provider value={{ content, infoContent }}>{children}</ContentContext.Provider>
);

export const useContent = () => useContext(ContentContext);
