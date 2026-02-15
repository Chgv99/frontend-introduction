'use client';

import { Button } from "@/components/ui/button";
import MainContent from "@/components/ui/main-content";
import { useDictionary } from "@/hooks/useDictionary";
import { useRouter } from "next/navigation";

export default function HomeContent() {
  const router = useRouter();
  const dict = useDictionary();
  return (
    <MainContent title={dict.home.title}>
      <p className="mb-10">{dict.home.welcome}</p>
      <Button
        onClick={() => router.push('/table')}
      >
        {dict.home.goToTable}
      </Button>
    </MainContent>
  );
}