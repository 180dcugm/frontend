import Container from "@/components/layout/Container";
import Image from "next/image";

const guidebookPdf = "/file/ConsultingBootcampGuidebook2027.pdf";

export const GuideBookBootcamp = ({ guidebookUrl }: { guidebookUrl: string }) => {
  return (
    <div id="bootcamp-guidebook" className="relative scroll-mt-24">
      {/* Mobile background */}
      <Image
        alt="backgroundBawahMobile"
        src="/img/bootcamp/backgroundBawahMobile.webp"
        width={2000}
        height={2000}
        className="absolute inset-0 z-0 min-h-screen w-screen lg:hidden"
      />
      <Image
        alt="bintang bawah mobile"
        src="/img/bootcamp/bintangBawahMobile.webp"
        width={2000}
        height={2000}
        className="absolute top-[5%] left-[18%] z-10 w-[80%] lg:hidden"
      />
      <Image
        alt="city"
        src="/img/bootcamp/kotaBawahMobile.webp"
        width={2000}
        height={2000}
        className="absolute bottom-0 z-0 w-full lg:hidden"
      />
      {/* Desktop background */}
      <Image
        alt="backgroundBawahDesktop"
        src="/img/bootcamp/backgroundBawahDesktop.webp"
        width={2000}
        height={2000}
        className="inset-0 z-0 hidden min-h-screen w-screen lg:absolute lg:block"
      />
      <Image
        alt="bintang bawah desktop"
        src="/img/bootcamp/bintangBawahDesktop.webp"
        width={2000}
        height={2000}
        className="top-0 left-[3vw] z-10 hidden w-[160vw] max-w-none lg:absolute lg:block"
      />
      <Image
        alt="city"
        src="/img/bootcamp/kotaBawahDesktop.webp"
        width={2000}
        height={2000}
        className="absolute bottom-0 z-0 hidden w-full lg:block"
      />
      {/* Background Fleksibel */}
      <Image
        alt="ellipse bawah"
        src="/img/bootcamp/ellipseBawah.webp"
        width={2000}
        height={2000}
        className="absolute -bottom-[130vw] -left-[71vw] z-0 w-[231vw] max-w-none"
      />
      <Container className="relative z-30 flex h-fit w-screen flex-col items-center leading-none lg:justify-center">
        <Image
          alt="Bootcamp Guidebook"
          src="/img/bootcamp/bootcampGuidebook.webp"
          width={2000}
          height={2000}
          className="w-[100%] lg:w-[50%]"
        />
        <div className="relative mt-[6%] flex min-h-40 w-[90%] items-center justify-center pb-8 lg:mb-[4%]">
          <div className="z-30 flex h-full w-full items-center justify-center rounded-[20.43px] bg-gradient-to-b from-[#77BA47] to-[#58B9D1] p-[9.83px] lg:p-[31px]">
            <Image
              alt="down tree atas"
              src="/img/bootcamp/downTree.webp"
              width={2000}
              height={2000}
              className="absolute top-0 left-0 z-40 w-[20%] -translate-x-[10%] -translate-y-[90%] -rotate-68 lg:w-[10%] lg:-translate-x-[60%] lg:-translate-y-[80%]"
            />
            <Image
              alt="down tree bawah"
              src="/img/bootcamp/downTree.webp"
              width={2000}
              height={2000}
              className="lg:translate-x-[] absolute right-0 bottom-0 z-50 w-[20%] translate-x-[25%] translate-y-[85%] rotate-120 lg:w-[10%] lg:rotate-140"
            />
            <Image
              alt="plsfix"
              src="/img/bootcamp/plsfix.webp"
              width={2000}
              height={2000}
              className="pointer-events-none absolute top-0 right-0 z-50 w-[55%] translate-x-[12%] -translate-y-[50%] rotate-35 lg:hidden"
            />
            <Image
              alt="ring"
              src="/img/bootcamp/cincin.webp"
              width={2000}
              height={2000}
              className="pointer-events-none absolute bottom-0 left-0 z-50 w-[55%] -translate-x-[25%] translate-y-[35%] rotate-0 lg:left-20 lg:w-[20%] lg:translate-y-[60%]"
            />
            <div className="relative z-40 w-full overflow-hidden rounded-lg bg-white">
              <div className="font-lato-bold flex flex-wrap justify-center gap-x-5 gap-y-3 px-4 py-4 text-center text-sm leading-snug text-green-700 sm:text-base">
                <a href={guidebookUrl} target="_blank" rel="noopener noreferrer" className="underline">
                  Open the Consulting Bootcamp Guidebook
                </a>
                <a href={guidebookPdf} download className="underline">
                  Download PDF
                </a>
              </div>
              <iframe
                src={`${guidebookPdf}#view=FitH`}
                title="2027 Consulting Bootcamp Guidebook"
                loading="lazy"
                className="h-[70vh] min-h-96 w-full border-t border-gray-200 lg:h-[80vh]"
              />
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};
