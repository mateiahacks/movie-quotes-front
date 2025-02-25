import Image from "next/image";
import useMovieForm from "./useMovieForm";
import { FormProvider, SubmitHandler } from "react-hook-form";
import { Button, DragAndDrop, Input, Textarea } from "@/components";
import { MovieFormFields } from "@/types";
import { GenreSelect } from "../GenreSelect";

const MovieForm = () => {
  const {
    user,
    formMethods,
    handleSubmit,
    handleUpload,
    selectedImage,
    setSelectedImage,
    genres,
    selectedGenres,
    handleGenreRemove,
    handleGenreSelect,
  } = useMovieForm();

  const onSubmit: SubmitHandler<MovieFormFields> = (data: MovieFormFields) => {
    console.log(data);
  };

  return (
    user && (
      <div className="w-full">
        <div className="h-16 border-b border-[#EFEFEF33] flex items-center justify-center w-full mb-6">
          <h2 className="text-xl font-bold">Add form</h2>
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
            <Input
              isPosting={true}
              name="title_en"
              label="Movie name"
              language="en"
            />
            <Input
              isPosting={true}
              name="title_ka"
              label="ფილმის სახელი"
              language="ka"
            />
            <GenreSelect
              genres={genres}
              selectedGenres={selectedGenres}
              handleRemove={handleGenreRemove}
              handleSelect={handleGenreSelect}
            />
            <Input
              isPosting={true}
              name="director_en"
              label="Director"
              language="en"
            />
            <Input
              isPosting={true}
              name="director_ka"
              label="რეჟისორი"
              language="ka"
            />
            <Textarea name="description_en" label="Description" language="ka" />
            <Textarea
              name="description_ka"
              label="ფილმის აღწერა"
              language="en"
            />
            <DragAndDrop
              selectedImage={selectedImage}
              handleUpload={handleUpload}
              setSelectedImage={setSelectedImage}
            />
            <Button type="submit" className="w-full h-10 text-md">
              Submit
            </Button>
          </form>
        </FormProvider>
      </div>
    )
  );
};

export default MovieForm;
