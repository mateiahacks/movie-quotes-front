import { CommentIcon, HeartIcon } from "@/components";
import { Quote } from "@/types";
import Image from "next/image";
import { useRouter } from "next/router";
import React from "react";

const QuoteListing: React.FC<{ quote: Quote }> = ({ quote }) => {
  const { locale } = useRouter();

  return (
    <div className="w-full md:w-[50rem] bg-background-dark p-5 rounded-md">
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
    </div>
  );
};

export default QuoteListing;
