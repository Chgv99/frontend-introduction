'use client';

import { LanguageContext } from "@/context/LanguageContext"
import { useContext } from "react"

export function useDictionary() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useDictionary must be inside LanguageProvider')
  return ctx
}