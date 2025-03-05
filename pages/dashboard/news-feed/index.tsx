import {
  DashboardLayout,
  EditIcon,
  FormWrapperModal,
  QuoteCard,
  QuoteForm,
  SearchIcon,
} from "@/components";
import { useQoutes } from "@/hooks";
import { Quote } from "@/types";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import InfiniteScroll from "react-infinite-scroll-component";

const Quotes = () => {
  const {
    pages,
    fetchNextPage,
    hasNextPage,
    isFetching,
    showSearch,
    toggleShowSearch,
    searchRef,
    handleSearch,
    toggleShowQuoteForm,
    showQuoteForm,
    likeOrDislike,
    t,
  } = useQoutes();

  return (
    <DashboardLayout>
      <FormWrapperModal
        show={showQuoteForm}
        toggleShow={toggleShowQuoteForm}
        className="overflow-visible"
      >
        <QuoteForm toggleShowForm={toggleShowQuoteForm} />
      </FormWrapperModal>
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
          <div className="flex items-center gap-5 w-full md:w-[52rem]">
            <div
              className="flex -mb-5 md:mb-0 gap-3 cursor-pointer md:bg-grayish-blue rounded-md w-full items-center px-4 h-[5rem] md:h-[2.4rem]"
              onClick={toggleShowQuoteForm}
            >
              <EditIcon />
              <p className="mt-1">{t("write-new-quote")}</p>
            </div>
            {!showSearch && (
              <div
                className="hidden md:flex items-center gap-3"
                onClick={toggleShowSearch}
              >
                <SearchIcon className="w-4 h-4" />

                <span>{t("search")}</span>
              </div>
            )}
            {showSearch && (
              <div className="flex items-center w-[280%]" ref={searchRef}>
                <div className="border-b border-light-gray h-[2.4rem] pt-[0.6rem] pr-3">
                  <SearchIcon className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  placeholder={t("search-placeholder")}
                  className="h-[2.4rem] border-b border-light-gray bg-inherit outline-none w-full"
                  autoFocus
                  onChange={handleSearch}
                />
              </div>
            )}
          </div>
          {pages
            .map((page) => page.data.data)
            .flat()
            .map((quote: Quote, index: number) => (
              <QuoteCard
                key={index}
                quote={quote}
                likeOrDislike={likeOrDislike}
              />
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
      ...(await serverSideTranslations(locale, [
        "errors",
        "news-feed",
        "movies",
        "profile",
        "landing",
      ])),
    },
  };
}
