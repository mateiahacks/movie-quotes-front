import Image from "next/image";
import useQuoteForm from "./useQuoteForm";
import { FormProvider, SubmitHandler } from "react-hook-form";
import { QuoteFormFields } from "@/types";
import { Button, DragAndDrop, Loader, Textarea, TrashIcon } from "@/components";
import { ChooseMovie } from "../ChooseMovie";
import React from "react";
import { objectToFormData } from "@/helpers";
import { Props } from "./types";

type SingleFormField = "content_en" | "content_ka" | "root" | `root.${string}`;

const QuoteForm: React.FC<Props> = ({
  toggleShowForm,
  movie,
  quote,
  handleDelete,
  isDeleting,
}) => {
  const {
    user,
    formMethods,
    handleSubmit,
    handleUpload,
    selectedImage,
    setSelectedImage,
    movies,
    selectedMovie,
    setSelectedMovie,
    isPending,
    createOrUpdateQuote,
    setError,
    t,
  } = useQuoteForm(toggleShowForm, quote);

  const onSubmit: SubmitHandler<QuoteFormFields> = (data: QuoteFormFields) => {
    if (!selectedMovie && !movie) {
      setError("movie" as SingleFormField, { message: "Select movie" });
      return;
    }
    const result = {
      content: {
        en: data.content_en,
        ka: data.content_ka,
      },
      movie_id: movie ? movie.id : selectedMovie?.id,
      image: data.image ? data.image[0] : null,
    };

    createOrUpdateQuote(objectToFormData(result));
  };

  return (
    user && (
      <div className="w-full relative">
        {quote && (
          <>
            {isDeleting ? (
              <Loader />
            ) : (
              <TrashIcon
                className="absolute top-5 left-5"
                onClick={handleDelete}
              />
            )}
          </>
        )}
        <div className="h-16 border-b border-[#EFEFEF33] flex items-center justify-center w-full mb-5">
          <h2 className="text-xl font-bold">{t("edit-quote")}</h2>
        </div>
        <div className="flex gap-7 items-center cursor-pointer w-48 px-6 mb-6">
          <Image
            alt="profile"
            className="rounded-full object-contain object-center w-16 h-16"
            src={user.avatar ? user.avatar : "/images/default-avatar.png"}
            width={50}
            height={50}
          />
          <h2 className="text-xl">{user.name}</h2>
        </div>
        <FormProvider {...formMethods}>
          <form
            className="px-6 flex flex-col gap-5"
            onSubmit={handleSubmit(onSubmit)}
          >
            <Textarea
              name="content_en"
              label="New quote"
              language="en"
              className="indent-[5.5rem]"
            />
            <Textarea
              name="content_ka"
              label="ახალი ციტატა"
              language="ka"
              className="indent-[7.5rem]"
            />
            <DragAndDrop
              handleUpload={handleUpload}
              setSelectedImage={setSelectedImage}
              selectedImage={selectedImage}
            />
            {!movie && (
              <ChooseMovie
                movies={movies}
                selectedMovie={selectedMovie}
                setSelectedMovie={setSelectedMovie}
              />
            )}
            <Button type="submit" className="w-full h-10 text-md">
              {isPending ? <Loader /> : t("save")}
            </Button>
          </form>
        </FormProvider>
      </div>
    )
  );
};

export default QuoteForm;
