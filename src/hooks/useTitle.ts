import { capitalize } from "@/utils/string";
import { usePathname } from "next/navigation";

export default function useTitle(): string {
    const pathname = usePathname();
    const title = pathname.split('/')[2];
    return capitalize(title);
}