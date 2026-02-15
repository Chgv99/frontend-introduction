'use client';

import useTitle from "@/hooks/useTitle";
import { usePathname } from "next/navigation";

export default function Header() {
	const pathname = useTitle();
	return (
		<div className="flex w-full h-16 items-center p-10">
			<h1 className="flex-1 text-lg font-bold">{pathname}</h1>
		</div>
	);
}