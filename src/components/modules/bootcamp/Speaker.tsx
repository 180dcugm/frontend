"use client";

// Import Packages
import React from "react";
import Image from "next/image";
import Container from "@/components/layout/Container";
import Button180 from "@/components/elements/Button180";
import { BsCalendar2CheckFill } from "react-icons/bs";
import { HiLocationMarker } from "react-icons/hi";
import { useMobile } from "@/hooks/MobileProvider";
import { useTablet } from "@/hooks/TabletProvider";
import { bootcampBenefits, speakerSessions } from "@/data/timelineBootcamp";

export function Speaker() {
  const isMobile = useMobile();
  const isTablet = useTablet();
  const speakers = ["TBA", "TBA", "TBA"];

  return (
    <div className="relative z-10 min-h-fit w-full bg-[#C4E2E4]">
      <Container className="relative z-10 flex min-h-fit w-full flex-col items-center justify-start bg-[#C4E2E4] py-0 leading-none lg:py-20">
        <Image
          alt="awan"
          src="/img/bootcamp/awan.webp"
          width={2000}
          height={2000}
          className="absolute top-0 left-0 z-0 w-[100%] -translate-x-[18%] -translate-y-[20%] lg:w-[50%] lg:-translate-x-[30%] lg:-translate-y-[10%] lg:scale-x-[-1]"
        />
        <Image
          alt="awan"
          src="/img/bootcamp/awan.webp"
          width={2000}
          height={2000}
          className="absolute top-0 right-0 z-0 w-[100%] translate-x-[80%] -translate-y-[15%] lg:w-[50%] lg:translate-x-[45%] lg:-translate-y-[10%] lg:scale-x-[-1]"
        />
        <Image
          alt="awan"
          src="/img/bootcamp/awan.webp"
          width={2000}
          height={2000}
          className="absolute right-0 bottom-0 z-0 w-[100%] translate-x-[60%] translate-y-[25%] scale-x-[-1] lg:right-auto lg:left-1/2 lg:w-[50%] lg:-translate-x-1/2 lg:translate-y-[35%] lg:scale-x-[1]"
        />
        <Image
          alt="bintangTengahAtas"
          src="/img/bootcamp/bintangTengahAtas.webp"
          width={2000}
          height={2000}
          className="absolute top-55 left-5 z-0 hidden w-[100%] lg:block"
        />
        <div className="relative mx-auto flex h-fit w-full items-center justify-center overflow-clip">
          <div className="relative flex w-full flex-col items-center justify-center">
            <Image
              data-aos="fade-up"
              alt="judulBootcamp"
              src="/img/bootcamp/judulBootcamp.webp"
              width={2000}
              height={2000}
              className="mx-auto mt-[2%] w-[70%] sm:w-[60%] md:w-[70%] lg:mt-[8%] lg:w-[35%]"
            />
            {/* Main Layout */}
            <div className="relative mt-[3%] flex w-[95%] flex-col items-center pb-[4%] lg:grid lg:grid-cols-[minmax(0,42fr)_minmax(0,58fr)] lg:items-start lg:gap-x-8 lg:pb-[10%] xl:gap-x-12">
              {/* Left Column */}
              <div className="mb-4 w-full lg:col-start-1 lg:row-start-2 lg:mb-0">
                <Image
                  data-aos="fade-right"
                  alt="ring"
                  src="/img/bootcamp/cincin.webp"
                  width={2000}
                  height={2000}
                  className="absolute bottom-0 left-0 z-10 hidden w-[20%] -translate-x-[5%] translate-y-[5%] lg:block"
                />
                <div className="flex w-full flex-col items-center">
                  <Image
                    data-aos={isMobile || isTablet ? "fade-up" : "fade-right"}
                    alt="Speaker silhouettes"
                    src="/img/bootcamp/vektorSiluet.webp"
                    unoptimized
                    width={678}
                    height={319}
                    className="h-auto w-[90%]"
                  />
                  <div
                    data-aos="fade-up"
                    className="font-lato-semibold relative grid w-full grid-cols-2 gap-2 rounded-[13.2px] bg-white p-3 pt-5 shadow-[0px_4px_6px_0px_rgba(0,0,0,0.25)] sm:gap-3 lg:grid-cols-1 lg:gap-5 lg:rounded-[38.79px] lg:px-4 lg:pt-9 lg:pb-7 lg:shadow-[12px_16px_4px_0px_rgba(0,0,0,0.4)]"
                  >
                    <div className="absolute inset-x-[4%] -top-5 z-10 grid grid-cols-3 gap-2 text-center text-xs sm:gap-4 lg:-top-7 lg:gap-6 lg:text-base">
                      {speakers.map((item, index) => (
                        <div
                          key={index}
                          className="rounded-[10.47px] bg-white py-2 shadow-[0px_6.11px_3.49px_0px_rgba(0,0,0,0.25)] sm:py-3 lg:py-4"
                        >
                          <p>{item}</p>
                        </div>
                      ))}
                    </div>
                    <div
                      data-aos="fade-right"
                      className="flex min-w-0 flex-col justify-center rounded-[8.18px] px-2 py-3 text-xs leading-tight shadow-[0px_5px_9px_rgba(0,0,0,0.25)] sm:px-5 sm:text-base md:text-[27px] lg:gap-y-5 lg:rounded-[26px] lg:px-[7%] lg:py-[10%] lg:text-[28px] xl:text-[30px]"
                    >
                      <p className="flex items-center gap-2 border-b border-black/20 py-2 sm:gap-4 lg:gap-6 lg:py-7">
                        <BsCalendar2CheckFill className="shrink-0" /> 4–31 January 2027
                      </p>
                      <p className="flex items-center gap-2 py-2 sm:gap-4 lg:gap-6 lg:border-b lg:border-black/20 lg:py-7">
                        <HiLocationMarker className="shrink-0" /> Online
                      </p>
                    </div>
                    <div
                      data-aos={isMobile || isTablet ? "fade-left" : "fade-right"}
                      className="flex min-w-0 flex-col justify-center gap-3 rounded-[8.18px] px-2 py-3 text-xs leading-tight shadow-[0px_5px_9px_rgba(0,0,0,0.25)] sm:px-5 sm:text-base md:text-[28px] lg:flex-row lg:items-center lg:justify-between lg:gap-6 lg:rounded-[26px] lg:px-[7%] lg:py-[10%] lg:text-[32.75px]"
                    >
                      <p>Register yourself through:</p>
                      <Button180
                        color="green"
                        className="font-avenir-heavy w-full shrink-0 rounded-[8.54px] px-2 py-[10px] text-[10px] sm:text-sm md:text-[25px] lg:w-auto lg:rounded-[24.23px] lg:px-5 lg:py-[17px] lg:text-[clamp(16px,1.5vw,24.23px)]"
                        text="Enroll Me"
                        href="/events/bootcamp/registration"
                      />
                    </div>
                  </div>
                </div>
              </div>
              {/* Right Column */}
              <div className="flex w-full flex-col-reverse lg:contents">
                {/* Upper Right Column */}
                <div className="relative mb-[3%] flex w-full flex-col items-center justify-end rounded-[13.52px] bg-gradient-to-r from-[#77BA47] to-transparent p-[2.79px] lg:col-start-2 lg:row-start-1 lg:mb-0 lg:rounded-[38.39px] lg:p-[8px] lg:shadow-[12px_16px_4px_0px_rgba(0,0,0,0.4)]">
                  <Image
                    data-aos="fade-left"
                    alt="downtree"
                    src="/img/bootcamp/downTree.webp"
                    width={2000}
                    height={2000}
                    className="absolute -top-1 right-1 z-10 w-[15%] lg:-top-5 lg:right-4"
                  />
                  <Image
                    data-aos="fade-left"
                    alt="ring"
                    src="/img/bootcamp/cincin.webp"
                    width={2000}
                    height={2000}
                    className="absolute top-0 right-0 z-10 hidden w-[30%] -translate-x-[40%] -translate-y-[55%] scale-x-[-1] lg:block"
                  />
                  <div className="relative flex h-full w-full items-center justify-center rounded-[13px] bg-white lg:rounded-[36px]">
                    <div className="flex w-[87%] flex-col items-start justify-center gap-y-5 py-[7%] lg:gap-y-10">
                      <p
                        data-aos={isMobile || isTablet ? "fade-up" : "fade-left"}
                        className="font-lato-black text-outline-decoration text-[15.1px] text-[#77BA47] md:text-[38px] lg:text-[43.32px]"
                      >
                        What Will YOU Get?
                      </p>
                      <div
                        data-aos={isMobile || isTablet ? "fade-up" : "fade-left"}
                        className="grid w-full flex-1 grid-cols-1 gap-1 lg:grid-cols-2 lg:gap-7 lg:gap-x-8"
                      >
                        {bootcampBenefits.map(({ title, description }) => (
                          <div
                            key={title}
                            className="relative h-full rounded-[9.06px] bg-gradient-to-r from-[#77BA47] to-transparent p-[0.5px] shadow-[0px_1.74px_3.14px_rgba(0,0,0,0.25)] lg:rounded-[26px] lg:p-[1px] lg:shadow-[0px_5px_9px_rgba(0,0,0,0.25)]"
                          >
                            <div className="flex h-full flex-col items-center justify-center rounded-[8.7px] bg-white py-3 lg:rounded-[25px] lg:py-5">
                              <div className="font-lato-semibold px-[8%] text-center text-xs leading-snug text-black md:text-sm xl:text-base">
                                <h3 className="font-lato-bold mb-1">{title}</h3>
                                <p>{description}</p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                {/* Under Right Column */}
                <div className="relative mb-[4%] flex w-full flex-col items-center justify-end rounded-[13.74px] bg-gradient-to-r from-[#6DB8BB] to-transparent p-[2.83px] lg:col-start-2 lg:row-start-2 lg:mt-5 lg:mb-0 lg:rounded-[38.39px] lg:p-[8px] lg:shadow-[12px_16px_4px_0px_rgba(0,0,0,0.4)]">
                  <Image
                    data-aos="fade-left"
                    alt="speaker"
                    src="/img/bootcamp/speaker.webp"
                    width={2000}
                    height={2000}
                    className="absolute top-0 right-0 z-10 w-[15%] -translate-x-[40%] translate-y-[30%]"
                  />
                  <Image
                    data-aos="fade-left"
                    alt="plsfix"
                    src="/img/bootcamp/plsfix.webp"
                    width={2000}
                    height={2000}
                    className="absolute top-0 right-0 z-10 hidden w-[30%] -translate-x-[40%] -translate-y-[40%] lg:block"
                  />
                  <Image
                    data-aos="fade-left"
                    alt="180dc_semicircle"
                    src="/img/bootcamp/180dc_semicircle.webp"
                    width={2000}
                    height={2000}
                    className="absolute right-0 bottom-0 z-10 hidden w-[35%] translate-y-[48%] rotate-38 lg:block"
                  />
                  <div className="relative flex h-full w-full items-center justify-center rounded-[12px] bg-white lg:rounded-[36px]">
                    <div className="flex w-[87%] flex-col items-start justify-center gap-y-3 py-[7%] lg:gap-y-8 lg:py-[6%]">
                      <p
                        className="font-lato-black text-outline-decoration text-[15.34px] text-[#A0D1D3] md:text-[38px] lg:text-[43.32px]"
                        data-aos={isMobile || isTablet ? "fade-up" : "fade-left"}
                      >
                        SPEAKER Sessions!
                      </p>
                      <div
                        data-aos={isMobile || isTablet ? "fade-up" : "fade-left"}
                        className="grid w-full auto-rows-fr grid-cols-2 gap-x-3 gap-y-2 md:gap-y-4 lg:gap-x-8 lg:gap-y-6"
                      >
                        {speakerSessions.map(({ name, theme }) => (
                          <div
                            key={name}
                            className="relative h-full w-full rounded-[9px] bg-gradient-to-r from-[#77BA47] to-transparent p-[0.5px] shadow-[0px_1.77px_3.19px_0px_rgba(0,0,0,0.25)] lg:rounded-[26px] lg:p-[1px] lg:shadow-[0px_5px_9px_0px_rgba(0,0,0,0.25)]"
                          >
                            {/* Content */}
                            <div
                              className="flex h-full flex-col gap-3 rounded-[9.3px] bg-white px-3 py-3 sm:px-4 lg:gap-4 lg:rounded-[25px] lg:py-5 xl:px-6 xl:py-6"
                            >
                              <div className="font-lato-bold text-xs leading-tight text-[#347377] md:text-[30px] lg:text-[33px]">
                                {name.replace(/^Speaker Session #(\d+)$/, "#Session $1")}
                              </div>
                              <h3 className="font-lato-bold my-auto text-center text-xs leading-tight text-black md:text-xl lg:text-[24.04px]">
                                {theme}
                              </h3>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
