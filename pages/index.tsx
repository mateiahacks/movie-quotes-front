import { Button } from "@/components";

export default function Home() {
  return (
    <div className="flex flex-col">
      <div className="w-full h-screen overflow-hidden z-10">
        <div className="bg-background-dark w-full h-full flex flex-col font-bold text-text-light text-5xl items-center justify-center gap-5">
          <h1>Find any quote in </h1>
          <h1>millions of movie lines</h1>
          <Button className="h-9 pt-2 text-[0.9rem] mt-5">Get started</Button>
        </div>
      </div>
      <div className="relative">
        <div className="parallax bg-[url(/images/interstellar.png)] z-20"></div>
        <div className="absolute w-full h-screen flex flex-col z-10 top-0">
          <div className="my-auto ml-52 font-bold text-text-light flex flex-col gap-5 z-10">
            <h1 className="text-5xl">“You have to leave somethig </h1>
            <h1 className="text-5xl">behind to go forward”</h1>
            <h1 className="mt-7 text-xl">Interstellar, 2014</h1>
          </div>
        </div>
        <div className="parallax bg-[url(/images/tenenbaums.png)] z-20"></div>
        <div className="absolute w-full h-screen flex flex-col z-10 top-[100vh]">
          <div className="my-auto ml-52 font-bold text-text-light flex flex-col gap-5 z-10">
            <h1 className="text-5xl">{`“I think we're justgonna have`} </h1>
            <h1 className="text-5xl">to be secretly in love with each other</h1>
            <h1 className="text-5xl">and leave it that</h1>
            <h1 className="mt-7 text-xl">The Royal Tenenbaums, 2001</h1>
          </div>
        </div>
        <div className="parallax bg-[url(/images/ring.png)] z-20"></div>
        <div className="absolute w-full h-screen flex flex-col z-10 top-[200vh]">
          <div className="my-auto ml-52 font-bold text-text-light flex flex-col gap-5 z-10">
            <h1 className="text-5xl">{`“I think we're justgonna have`} </h1>
            <h1 className="text-5xl">to be secretly in love with each other</h1>
            <h1 className="text-5xl">and leave it that</h1>
            <h1 className="mt-7 text-xl">The Royal Tenenbaums, 2001</h1>
          </div>
        </div>
      </div>
    </div>
  );
}
