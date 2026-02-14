import Image from "next/image";

export function Footer() {
    return (
        <div className="w-full flex">
            <h1 className="flex-1 text-lg"></h1>
            <div className="w-auto justify-items-center">
                <p className="font-light">Hecho con:</p>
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