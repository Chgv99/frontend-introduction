'use client';

import { useDictionary } from "@/hooks/useDictionary";
import { useRouter } from "next/navigation";
import { Button } from "./button";

export default function BackButton() {
    const router = useRouter();
    const dict = useDictionary();

    return (
        <Button
            onClick={() => router.back()}
        >
            {dict.goBack}
        </Button>
    )
}