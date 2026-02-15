// 'use client';

import { Footer } from "@/components/ui/footer";
import { notFound } from "next/navigation";
import { getDictionary, hasLocale } from "./dictionaries";
import HomeContent from "./home-content";
import useTranslate from "@/hooks/useTranslate";
import { useDictionary } from "@/hooks/useDictionary";

export default async function Home({ params }: PageProps<'/[lang]'>) {
  return (
    <div className="flex min-h-screen items-center justify-center font-sans dark:bg-black">
      <div className="flex h-auto w-full h-50 max-w-3xl flex-col items-center py-32 px-16 bg-white dark:bg-black sm:items-start">
        <HomeContent/>
        <Footer />
      </div>
    </div>
  );
}
