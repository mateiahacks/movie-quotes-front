import { DashboardLayout, QuoteCard } from "@/components";
import { useQoutes } from "@/hooks";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";

const Quotes = () => {
  const { qoutes } = useQoutes();

  return (
    <DashboardLayout>
      <div className="flex flex-col gap-6 absolute-center-x max-h-[50rem] overflow-auto no-scrollbar">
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
