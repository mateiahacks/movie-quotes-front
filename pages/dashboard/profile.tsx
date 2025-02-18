import { DashboardLayout } from "@/components";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";

const profile = () => {
  return (
    <DashboardLayout>
      <h1 className="text-black">Profileeee</h1>
    </DashboardLayout>
  );
};

export default profile;

export async function getStaticProps({ locale }: { locale: string }) {
  return {
    props: {
      ...(await serverSideTranslations(locale, ["profile", "landing"])),
    },
  };
}
