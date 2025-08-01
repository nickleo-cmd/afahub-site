"use client";
import { ThreeDMarquee } from "@/components/ui/3d-marquee";
import Navbar from "./Navbar";
import { Button } from "./ui/button";
import { ShineBorder } from "./magicui/shine-border";
import { TextAnimate } from "./magicui/text-animate";

export function HeroSection() {
  const imagesArray = Array.from(
    { length: 19 },
    (_, i) => `/images/hero/prod-grid-${i + 1}.png`
  );
  const images = [...imagesArray, ...imagesArray, ...imagesArray];
  return (
    <div>
      <Navbar />
      <div className="relative  overflow-hidden min-h-screen md:min-h-auto">
        {/* <div className="mx-auto flex w-full flex-col items-center my justify-center px-6 pt-22 pb-14  lg:py-52">
          <h2 className="relative z-20 mx-auto max-w-4xl text-center text-2xl font-bold text-balance text-white md:text-4xl lg:text-6xl">
            This is your life and it&apos;s ending one
            at a time.
          </h2>
          <p className="relative z-20 mx-auto max-w-2xl py-8 text-center text-sm text-neutral-200 md:text-base">
            You are not your job, you&apos;re not how much money you have in the
            bank. You are not the car you drive. You&apos;re not the contents of
            your wallet.
          </p>

          <div className="relative z-20 flex flex-wrap items-center justify-center gap-4 pt-4">

            <Button variant={"primary"} size={"lg"}>Notify Me</Button>
            <Button variant={"outline"} size={"lg"}>
                Read More
            </Button>
          </div>
        </div> */}

        <div className=" relative mx-auto max-w-2xl py-32 sm:py-48 z-20 lg:py-56">
          <div className="hidden sm:mb-8 sm:flex sm:justify-center">
            <div className="relative z-20 rounded-full px-3 py-1 font-sans text-sm leading-6 text-gray-400 ring-1 ring-green-pea-500/20">
              <ShineBorder shineColor={"#25703c"} />
              One Platform. Endless Agro Potential &nbsp;
              <a href="#notify" className="font-semibold text-green-pea-700">
                <span aria-hidden="true" className="absolute inset-0" />
                Coming Soon <span aria-hidden="true">&rarr;</span>
              </a>
            </div>
          </div>
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
              <TextAnimate
                animation="blurInUp"
                by="word"
                startOnView
                duration={0.6}
                once
              >
                High-quality Agro products with traceability and trust
              </TextAnimate>
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-300">
              From the heart of African farmlands to international buyers,
              African Agro Hub is creating a seamless agricultural network
              powered by technology.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Button asChild variant={"primary"} size={"lg"}>
                <a href="#notify">Notify Me</a>
              </Button>
              <Button variant={"outline"} size={"lg"}>
                <a href="#about">Read More</a>
              </Button>
            </div>
          </div>
        </div>

        {/* overlay */}
        <div className="absolute inset-0 z-10 h-full w-full bg-black/85" />
        <ThreeDMarquee
          className="pointer-events-none absolute inset-0 h-full w-full bg-green-900 rounded-none"
          images={images}
        />
      </div>
    </div>
  );
}
