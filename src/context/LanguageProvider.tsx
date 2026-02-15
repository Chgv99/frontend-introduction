'use client';

import { Dictionary } from "@/types/Dictionary"
import { LanguageContext } from "./LanguageContext"

export function LanguageProvider({
  dictionary,
  children,
}: {
  dictionary: Dictionary
  children: React.ReactNode
}) {
  
  return (
    <LanguageContext.Provider value={dictionary}>
      {children}
    </LanguageContext.Provider>
  )
}