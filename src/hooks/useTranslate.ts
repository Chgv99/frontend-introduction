import { getDictionary, hasLocale } from "@/app/[lang]/dictionaries";
import { notFound } from "next/navigation";

export default async function useTranslate(locale: string) {
    if (!hasLocale(locale)) notFound();
    return await getDictionary(locale);
}