"use client";

import { createContext, useContext } from "react";
import type { AddressMoves } from "@/lib/page-addresses";

// Built-in page → new address set in the admin (Pages → <page> → Page address)
const PageMovesContext = createContext<AddressMoves>({});

export function PageMovesProvider({ value, children }: { value: AddressMoves; children: React.ReactNode }) {
  return <PageMovesContext.Provider value={value}>{children}</PageMovesContext.Provider>;
}

export function usePageMoves() {
  return useContext(PageMovesContext);
}
