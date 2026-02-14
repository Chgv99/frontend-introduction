'use client';

import { Button } from "@/components/ui/button";
import { Footer } from "@/components/ui/footer";
import Header from "@/components/ui/header";
import MainContent from "@/components/ui/main-content";
import Title from "@/components/ui/title";
import Image from "next/image";
import { redirect } from "next/navigation";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center font-sans dark:bg-black">
      <div className="flex min-h-screen w-full h-50 max-w-3xl flex-col items-center  py-32 px-16 bg-white dark:bg-black sm:items-start">
        <MainContent title="Introducción al Frontend">
          <p>¡Bienvenido! Este proyecto está pensado para que lo inspecciones y juegues con él. Te ayudará a entender conceptos fundamentales del desarrollo frontend.</p>
          <Button
            onClick={() => redirect('/test')}
          >
            Go to table
          </Button>
        </MainContent>
        <Footer />
      </div>
    </div>
  );
}
