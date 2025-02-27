import { DashboardLayout, QuoteCard } from "@/components";
import { useQoutes } from "@/hooks";
import { Quote } from "@/types";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import InfiniteScroll from "react-infinite-scroll-component";

const Quotes = () => {
  const { pages, fetchNextPage, hasNextPage, isFetching } = useQoutes();

  return (
    <DashboardLayout>
      <InfiniteScroll
        dataLength={pages.map((e) => e.data.data).flat().length}
        next={fetchNextPage}
        hasMore={hasNextPage}
        loader={<h4>Loading...</h4>}
        endMessage={<p>No more posts</p>}
        scrollableTarget={"quote-list"}
        scrollThreshold={0.9}
      >
        <div
          className="flex flex-col items-center gap-6 absolute-center-x overflow-auto w-screen bg-[#191725] px-5 md:px-0 pb-10 h-[90%]"
          id="quote-list"
        >
          {pages
            .map((page) => page.data.data)
            .flat()
            .map((quote: Quote, index: number) => (
              <QuoteCard key={index} quote={quote} />
            ))}
          {isFetching && <div className="text-lg font-bold">Loading...</div>}
        </div>
      </InfiniteScroll>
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
