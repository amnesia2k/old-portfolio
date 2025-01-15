import { Button } from "@/components/ui/button";
import { heroImg } from "@/public";
import Image from "next/image";

export default async function Home() {
  return (
    <>
      {/* Desktop */}
      <div className="hidden xl:flex items-center justify-center h-full gap-5 px-12">
        <div className="flex flex-col h-screen justify-center gap-5 w-[600px]">
          <div>
            <h1 className="text-6xl leading-tight font-semibold">
              <span className="text-muted-foreground">Hey there, I'm</span>{" "}
              <br />
              Olatoye Olatilewa
            </h1>
          </div>

          <p>
            I am a frontend developer with expertise in creating responsive,
            user-friendly, and visually engaging web applications using modern
            technologies. I am passionate about delivering seamless user
            experiences through clean code, intuitive design, and innovative
            solutions. Driven by a commitment to tackling challenges, I aim to
            create impactful solutions that align with user needs and company
            goals.
          </p>

          <Button asChild className="w-[40%] bg-black dark:bg-white">
            <a
              className="text-[18px] font-semibold"
              href="https://docs.google.com/document/d/17hnXQlquLbd3nxw-OYypnt2mgbeKa-g05_phfeFT9j4/edit?usp=sharing"
              target="_blank"
              referrerPolicy="no-referrer"
            >
              View My Resumé
            </a>
          </Button>
        </div>

        <Image src={heroImg} alt="hero_img" width={400} height={400} />
      </div>

      {/* Mobile/Tablet */}
      <div className="xl:hidden">
        <div className="flex flex-col mt-[50px] md:mt-[100px] justify-center px-5 gap-5 text-center">
          <div>
            <h1 className="text-3xl leading-tight font-semibold">
              <span className="text-muted-foreground">Hey there, I'm</span>{" "}
              <br />
              Olatoye Olatilewa
            </h1>
          </div>

          <p>
            I am a frontend developer with expertise in creating responsive,
            user-friendly, and visually engaging web applications using modern
            technologies. I am passionate about delivering seamless user
            experiences through clean code, intuitive design, and innovative
            solutions. Driven by a commitment to tackling challenges, I aim to
            create impactful solutions that align with user needs and company
            goals.
          </p>

          <div className="flex justify-center">
            <Button asChild className="bg-black dark:bg-white">
              <a
                className="text-[18px] font-semibold"
                href="https://docs.google.com/document/d/17hnXQlquLbd3nxw-OYypnt2mgbeKa-g05_phfeFT9j4/edit?usp=sharing"
                target="_blank"
                referrerPolicy="no-referrer"
              >
                View My Resumé
              </a>
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
