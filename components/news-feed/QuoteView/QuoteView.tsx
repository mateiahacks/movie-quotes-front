import React from "react";
import useQuoteView from "./useQuoteView";
import Image from "next/image";
import {
  CommentIcon,
  HeartIcon,
  PencilIcon,
  TrashIcon,
} from "@/components/icons";
import { Loader } from "@/components/shared";
import { Props } from "./types";
import { CommentSection } from "../CommentSection";
import { Like } from "@/types";

const QuoteView: React.FC<Props> = ({
  quote,
  toggleShowEditForm,
  toggleShowView,
  isDeleting,
  handleDelete,
}) => {
  const { user, t, likeOrDislike } = useQuoteView(quote);

  const isLikedByMe =
    user && quote.likes.find((like: Like) => like.user_id === user.id);

  return (
    user && (
      <div className="full relative">
        <div className="flex absolute w-28 md:w-36 bg-inherit h-10 rounded-lg top-3 left-0 md:left-3">
          <div
            className="w-full h-full flex items-center justify-center cursor-pointer"
            onClick={() => {
              toggleShowEditForm();
              toggleShowView();
            }}
          >
            <PencilIcon />
          </div>
          <div className="w-[0.0625rem] bg-text-gray absolute-center h-1/3"></div>
          <div
            className="w-full h-full flex items-center justify-center cursor-pointer"
            onClick={handleDelete}
          >
            {isDeleting ? <Loader /> : <TrashIcon />}
          </div>
        </div>
        <div className="h-16 border-b border-[#EFEFEF33] flex items-center justify-center w-full mb-5">
          <h2 className="text-xl font-bold">{t("view-quote")}</h2>
        </div>
        <div className="px-6">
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
          <div className="space-y-4">
            <div className="h-[3.5rem] flex items-center gap-1 w-full border border-text-gray bg-inherit rounded-md relative">
              <p className="italic ttext-md w-[90%] md:text-xl px-3">{`"${quote.content["en"]}"`}</p>
              <p className="absolute text-lg text-text-gray top-3 right-3">
                Eng
              </p>
            </div>
            <div className="h-[3.5rem] flex items-center gap-1 w-full border border-text-gray bg-inherit rounded-md relative">
              <p className="italic text-md w-[90%] md:text-xl px-3">{`"${quote.content["ka"]}"`}</p>
              <p className="absolute text-lg text-text-gray top-3 right-3">
                ქარ
              </p>
            </div>
          </div>
          <Image
            alt="quote"
            className="rounded-md w-full h-96 my-6 object-cover object-center"
            src={
              quote.image
                ? quote.image
                : `https://picsum.photos/id/${quote.id * 8}/200/300`
            }
            width={600}
            height={600}
          />
          <div className="flex items-center gap-5 mt-2 mb-4">
            <div className="flex items-center gap-2 cursor-pointer">
              <p className="font-bold">{quote.comments_count}</p>
              <CommentIcon className="w-7 h-7" />
            </div>
            <div className="flex items-center gap-3 cursor-pointer">
              <p className="font-bold">{quote.likes_count}</p>
              <HeartIcon
                className="w-7 h-7"
                fill={isLikedByMe ? "red" : "white"}
                onClick={() => likeOrDislike({ id: quote.id, isLikedByMe })}
              />
            </div>
          </div>
          <CommentSection quote={quote} />
        </div>
      </div>
    )
  );
};

export default QuoteView;
