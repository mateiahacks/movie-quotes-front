import { DashboardLayout } from "@/components";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";

const Quotes = () => {
  return (
    <DashboardLayout>
      <div>Quotes</div>
    </DashboardLayout>
  );
};

export default Quotes;

export async function getStaticProps({ locale }: { locale: string }) {
  return {
    props: {
      ...(await serverSideTranslations(locale, ["profile", "landing"])),
    },
  };
}
