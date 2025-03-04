import { Button, WizardIcon } from "@/components";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import Link from "next/link";

export default function Page() {
  return (
    <div className="w-screen h-screen flex flex-col gap-10 items-center justify-center bg-background-dark text-white font-bold">
      <WizardIcon />
      <h2 className="text-5xl">You shall not pass!</h2>
      <p className="text-lg -mt-5">
        Sorry, but you don’t have permission to access this page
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
