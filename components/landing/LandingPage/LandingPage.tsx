import { Button, Poster } from "@/components";
import { useLanding } from "@/hooks";
import Link from "next/link";

const LandingPage = () => {
  const { t, user } = useLanding();

  return (
    <div className="flex flex-col">
      <div className="w-full h-screen overflow-hidden z-10">
        <div className="text-center md:text-start bg-background-dark w-full h-full flex flex-col font-bold text-text-light text-2xl md:text-5xl items-center justify-center gap-5">
          <h1 className="md:w-[50rem] text-center leading-[2.2rem] md:leading-[4rem]">
            {t("welcome")}
          </h1>
          <Link href={user ? "/dashboard/news-feed" : "/register"}>
            <Button className="h-10 pt-1 text-[1.2rem] mt-5">
              {t("get-started")}
            </Button>
          </Link>
        </div>
      </div>
      <div className="relative">
        <Poster
          bgImageClassName="bg-[url(/images/interstellar.png)]"
          topPositionClassName="top-0"
          quote="You have to leave something behind to go forward"
          signature="Interstellar, 2014"
        />
        <Poster
          bgImageClassName="bg-[url(/images/tenenbaums.png)]"
          topPositionClassName="top-[100vh]"
          quote="I think we're just gonna have to be secretly in love with each other and leave it that"
          signature="The Royal Tenenbaums, 2001"
        />
        <Poster
          bgImageClassName="bg-[url(/images/ring.png)]"
          topPositionClassName="top-[200vh]"
          quote="I think we're just gonna have to be secretly in love with each other and leave it that"
          signature="The Royal Tenenbaums, 2001"
        />
      </div>
    </div>
  );
};

export default LandingPage;
