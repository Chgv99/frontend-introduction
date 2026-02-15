'use client';

import { useDictionary } from "@/hooks/useDictionary";
import Image from "next/image";

export function Footer() {
  const dict = useDictionary();

  return (
    <div className="w-full flex p-10">
      <h1 className="flex-1 text-lg"></h1>
      <div className="w-auto justify-items-center">
        <p className="font-light">{dict.footer.madeWith}:</p>
        <Image
          className="dark:invert flex-none"
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        />
      </div>
    </div>
  );
}