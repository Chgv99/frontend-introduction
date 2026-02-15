'use client';

import { Dictionary } from "@/types/Dictionary";
import { createContext } from "react";

export const LanguageContext = createContext<Dictionary | null>(null);