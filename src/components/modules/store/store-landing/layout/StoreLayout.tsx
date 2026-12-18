import React from "react";
import PageHeader from "@/components/elements/PageHeader";
import Image from "next/image";

const StoreLayout = ({ children }: { children?: React.ReactNode }) => {
  return (
    <main className="relative min-h-screen w-full bg-[#444444]/10 bg-[url('/img/events/background.webp')] bg-cover bg-center bg-no-repeat bg-blend-multiply">
      <div className="relative">
        <PageHeader
          title="Our Products"
          subtitle="Explore the various products offered by 180 Degrees Consulting UGM."
        />
        <Image
          src="/img/mascot/mascot-love2.webp"
          alt="Eighty Mascot"
          unoptimized
          width={303}
          height={178}
          priority
          className="pointer-events-none select-none absolute -bottom-[4px] right-[16%] z-30 h-auto w-[105px] sm:right-[18%] sm:w-[145px] md:-bottom-[6px] md:w-[185px] lg:right-[20%] lg:w-[235px] xl:-bottom-[8px] xl:right-[24%] xl:w-[275px] 2xl:right-[27.4%] 2xl:w-[303px]"
        />
      </div>
      {/* Konten Utama dipasang di sini */}
      <div className="relative z-10 flex min-h-[50vh] w-full flex-col pb-[5vh] sm:pb-[10vh] lg:pb-[25vh]">
        {children}
      </div>
      <div
        className="pointer-events-none absolute -bottom-30 left-0 z-0 h-[300px] w-full overflow-hidden sm:-bottom-50 md:h-[400px] lg:h-[500px]"
        style={{
          maskImage: "linear-gradient(to bottom, transparent 0%, black 35%)",
          WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, black 35%)",
        }}
      >
        <Image
          src="/img/store/texture.webp"
          alt="texture"
          fill
          className="object-cover object-[center_60%] opacity-80"
        />
      </div>
    </main>
  );
};

export default StoreLayout;
