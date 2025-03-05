import {
  CommentIcon,
  EyeIcon,
  FormWrapperModal,
  HeartIcon,
  Loader,
  PencilIcon,
  QuoteForm,
  QuoteView,
  ThreeDotsIcon,
  TrashIcon,
} from "@/components";
import { Movie, Quote } from "@/types";
import Image from "next/image";
import React from "react";
import useQuoteListing from "./useQuoteListing";

const QuoteListing: React.FC<{ quote: Quote; movie: Movie }> = ({
  quote,
  movie,
}) => {
  const {
    locale,
    showPopup,
    toggleShowPopup,
    popupRef,
    deleteQuote,
    isDeleting,
    showEditForm,
    toggleShowEditForm,
    showView,
    toggleShowView,
    t,
  } = useQuoteListing();

  return (
    <div className="w-full md:w-[50rem] bg-background-dark p-5 rounded-md relative">
      <FormWrapperModal show={showEditForm} toggleShow={toggleShowEditForm}>
        <QuoteForm
          toggleShowForm={toggleShowEditForm}
          quote={quote}
          movie={movie}
          isDeleting={isDeleting}
          handleDelete={() => deleteQuote(quote.id)}
        />
      </FormWrapperModal>
      <FormWrapperModal show={showView} toggleShow={toggleShowView}>
        <QuoteView
          quote={quote}
          handleDelete={() => deleteQuote(quote.id)}
          isDeleting={isDeleting}
          toggleShowEditForm={toggleShowEditForm}
          toggleShowView={toggleShowView}
        />
      </FormWrapperModal>
      <div className="block w-full space-y-5 md:space-y-0 md:flex gap-10 items-center border-b border-[#EFEFEF33] pb-5">
        <Image
          alt={"image" + quote.id}
          src={
            quote.image
              ? quote.image
              : `https://picsum.photos/id/${quote.id * 8}/200/300`
          }
          width={100}
          height={100}
          className="object-cover w-full md:w-64 h-36"
        />
        <p className="italic">{`"${quote.content[locale ?? "en"]}"`}</p>
      </div>
      <div className="flex items-center gap-5 mt-2">
        <div className="flex items-center gap-2 cursor-pointer">
          <p className="font-bold">{quote.comments_count}</p>
          <CommentIcon className="w-7 h-7" />
        </div>
        <div className="flex items-center gap-3 cursor-pointer">
          <p className="font-bold">{quote.likes_count}</p>
          <HeartIcon className="w-7 h-7" />
        </div>
      </div>
      <ThreeDotsIcon
        className="absolute right-6 bottom-6 md:top-6 cursor-pointer"
        onClick={toggleShowPopup}
      />
      {showPopup && (
        <div
          className="flex flex-col gap-5 px-10 py-8 bg-grayish-blue absolute top-10 rounded-lg right-5 md:-right-36"
          ref={popupRef}
        >
          <div className="flex gap-3 cursor-pointer" onClick={toggleShowView}>
            <EyeIcon />
            <p>{t("view-quote")}</p>
          </div>
          <div
            className="flex gap-3 cursor-pointer"
            onClick={toggleShowEditForm}
          >
            <PencilIcon />
            <p>{t("edit")}</p>
          </div>
          <div
            className="flex gap-3 cursor-pointer"
            onClick={() => deleteQuote(quote.id)}
          >
            {isDeleting ? <Loader /> : <TrashIcon />}
            <p>{t("delete")}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default QuoteListing;
