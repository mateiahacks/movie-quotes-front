import { DashboardLayout, QuoteCard } from "@/components";
import { useQoutes } from "@/hooks";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";

const Quotes = () => {
  const { qoutes } = useQoutes();

  return (
    <DashboardLayout>
      <div className="flex flex-col items-center gap-6 absolute-center-x overflow-auto no-scrollbar w-screen bg-[#191725] px-5 md:px-0 pb-10">
        {qoutes.map((qoute) => (
          <QuoteCard key={qoute.id} quote={qoute} />
        ))}
      </div>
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
