"use client";
import { useRouter } from "next/navigation";
import React from "react";
import Image from "next/image";

const REDIRECT_SECONDS = 5;

// App Router 404 page (the old pages-style `404.tsx` was never picked up by
// the App Router, so visitors only ever saw Next's default 404).
export default function NotFound() {
  const router = useRouter();
  const [timer, setTimer] = React.useState<number>(REDIRECT_SECONDS);

  //Countdown, then move to the main page
  React.useEffect(() => {
    const intervalId = setInterval(() => {
      setTimer((prevTimer) => Math.max(prevTimer - 1, 0));
    }, 1000);
    const timeoutId = setTimeout(() => {
      router.replace("/");
    }, REDIRECT_SECONDS * 1000);
    return () => {
      clearInterval(intervalId);
      clearTimeout(timeoutId);
    };
  }, [router]);

  return (
    <div className="flex h-screen w-full flex-col items-center justify-center">
      <Image
        src="/images/404.png"
        width={700}
        height={500}
        alt="404"
        draggable={false}
        className="select-none"
      />
      <p className="mirrortext | select-none text-[4vw] sm:text-[1.6em] md:text-[1.8em] lg:text-[2em] xl:text-[2.2em] 2xl:text-[2.4em]">
        Automatically redirected in{" "}
        <span className="timer font-hs font-semibold ">{timer}</span> seconds
        <span className="font-hs font-semibold ">...</span>
      </p>
    </div>
  );
}
