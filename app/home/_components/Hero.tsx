import ButtonLink from "@/app/_components/ButtonLink";

export default function Hero() {
  return (
    <section className="relative flex flex-col lg:block">

      {/* 🎥 Video */}
      <div className="w-full lg:absolute lg:inset-0">
        <video
          className="h-[40vh] w-full object-cover lg:h-full"
          src="/videos/reference.mp4"
          autoPlay
          muted
          loop
          playsInline
        />
      </div>

      {/* 🌑 Overlay */}
      <div className="absolute inset-0 hidden lg:block" />

      {/* 📦 Content */}
      <div className="relative z-10 w-full md:mx-auto flex min-h-[60vh] lg:min-h-[calc(100vh-84px)] max-w-[1680px] flex-col justify-end px-5 py-12 sm:px-10 sm:py-16 lg:px-16 xl:px-24">

        <div className="max-w-3xl text-black">

          <h1 className="text-3xl font-semibold leading-[1.2] sm:text-4xl md:text-5xl lg:text-7xl xl:text-[82px]">
            Experience the future of dental care
          </h1>

          <p className="mt-5 max-w-2xl text-sm leading-6 text-black/80 sm:mt-6 sm:text-base md:text-lg lg:text-xl">
            Offering a premium range of dental implants designed for high performance and reliability, backed by groundbreaking scientific innovation.
          </p>

          <div className="mt-8 sm:mt-10 lg:mt-14">
            <ButtonLink href="/product" variant="secondary">
              Learn more
            </ButtonLink>
          </div>

        </div>

      </div>
    </section>
  );
}