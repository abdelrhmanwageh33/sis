import Image from "next/image";
import React from "react";
import ButtonLink from "./ButtonLink";

type ClinicalImageProps = {
  srcbg: string;
  srcsm: string;
  alt: string;
  h1: string;
  p: string;
  rout: string;
};

export default function Feature({
  srcbg,
  srcsm,
  alt,
  h1,
  p,
  rout,
}: ClinicalImageProps) {
  return (
    <section className="relative flex flex-col lg:block overflow-hidden ">

      {/* Image */}
    <div className="relative w-full h-[300px] sm:h-[400px] lg:absolute lg:inset-0 lg:h-full">

  {/* 📱 Mobile Image */}
  <Image
    src={srcsm}
    alt={alt}
    fill
    priority
    className="object-cover object-center lg:hidden"
  />

  {/* 💻 Desktop Image */}
  <Image
    src={srcbg}
    alt={alt}
    fill
    priority
    className="hidden object-cover object-center lg:block"
  />

</div>

      {/* Content */}
      <div className="relative z-10 w-full flex flex-col justify-center px-5 py-12 sm:px-10 lg:min-h-screen lg:px-16 xl:px-24">
        
        <div className="max-w-3xl text-black">
          
          <h1 className="text-2xl font-semibold leading-[1.2] sm:text-4xl md:text-5xl lg:text-7xl ">
            {h1}
          </h1>

          <p className="mt-5 max-w-2xl text-sm leading-6 text-black/80 sm:mt-6 sm:text-base md:text-lg lg:text-xl">
            {p}
          </p>

          <div className="mt-8 sm:mt-10 lg:mt-14">
            <ButtonLink href={rout} variant="transparent">
              Learn more
            </ButtonLink>
          </div>

        </div>
      </div>
    </section>
  );
}