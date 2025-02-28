import Image from "next/image";
import useQuoteForm from "./useQuoteForm";
import { FormProvider, SubmitHandler } from "react-hook-form";
import { QuoteFormFields } from "@/types";
import { Button, DragAndDrop, Textarea } from "@/components/shared";
import { ChooseMovie } from "../ChooseMovie";

const QuoteForm = () => {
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
  } = useQuoteForm();

  const onSubmit: SubmitHandler<QuoteFormFields> = (data: QuoteFormFields) => {
    console.log(data);
  };

  return (
    user && (
      <div className="w-full">
        <div className="h-16 border-b border-[#EFEFEF33] flex items-center justify-center w-full mb-5">
          <h2 className="text-xl font-bold">Write new quote</h2>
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
            <ChooseMovie
              movies={movies}
              selectedMovie={selectedMovie}
              setSelectedMovie={setSelectedMovie}
            />
            <Button type="submit" className="w-full h-10 text-md">
              Post
            </Button>
          </form>
        </FormProvider>
      </div>
    )
  );
};

export default QuoteForm;
