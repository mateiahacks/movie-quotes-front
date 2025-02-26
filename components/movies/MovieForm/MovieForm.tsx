import Image from "next/image";
import useMovieForm from "./useMovieForm";
import { FormProvider, SubmitHandler } from "react-hook-form";
import { Button, DragAndDrop, Input, Loader, Textarea } from "@/components";
import { Movie, MovieFormFields } from "@/types";
import { GenreSelect } from "../GenreSelect";
import { objectToFormData } from "@/helpers";

const MovieForm: React.FC<{ toggleShowForm: () => void; movie?: Movie }> = ({
  toggleShowForm,
  movie,
}) => {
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
    createMovie,
    isLoading,
    t,
  } = useMovieForm(toggleShowForm, movie);

  const onSubmit: SubmitHandler<MovieFormFields> = (data: MovieFormFields) => {
    const result = {
      title: {
        en: data.title_en,
        ka: data.title_ka,
      },
      description: {
        en: data.description_en,
        ka: data.description_ka,
      },
      director: {
        en: data.director_en,
        ka: data.director_ka,
      },
      release_date: data.release_date,
      image: data.image ? data.image[0] : null,
      genres: selectedGenres,
    };
    createMovie(objectToFormData(result));
  };

  return (
    user && (
      <div className="w-full">
        <div className="h-16 border-b border-[#EFEFEF33] flex items-center justify-center w-full mb-5">
          <h2 className="text-xl font-bold">
            {movie ? t("edit-movie") : t("add-movie")}
          </h2>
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
            <Input isPosting={true} name="release_date" label="წელი/year" />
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
              {isLoading ? <Loader /> : movie ? t("save") : t("add-movie")}
            </Button>
          </form>
        </FormProvider>
      </div>
    )
  );
};

export default MovieForm;
