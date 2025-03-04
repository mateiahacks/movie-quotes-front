import { Button, GhostIcon } from "@/components";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import Link from "next/link";

export default function Page() {
  return (
    <div className="w-screen h-screen flex flex-col gap-10 items-center justify-center bg-background-dark text-white font-bold">
      <GhostIcon />
      <h2 className="text-5xl">Whoops!</h2>
      <p className="text-lg -mt-5">
        {"We can't see the page you are looking for"}
      </p>
      <Link href={"/"}>
        <Button className="h-9">Return home</Button>
      </Link>
    </div>
  );
}

export async function getStaticProps({ locale }: { locale: string }) {
  return {
    props: {
      ...(await serverSideTranslations(locale, ["errors"])),
    },
  };
}
