import { CommentIcon, HeartIcon } from "@/components";
import { Quote } from "@/types";
import Image from "next/image";
import { useRouter } from "next/router";

const QuoteCard: React.FC<{ quote: Quote }> = ({ quote }) => {
  const { locale } = useRouter();

  return (
    <div className="bg-background-dark p-4 w-fit md:w-[52rem] flex flex-col gap-6 rounded-lg">
      <div className="flex items-center gap-4">
        <Image
          alt="profile"
          className="rounded-full object-cover object-center w-14 h-14"
          src={
            quote.user.avatar ? quote.user.avatar : "/images/default-avatar.png"
          }
          width={50}
          height={50}
        />
        <p>{quote.user.name}</p>
      </div>
      <p>{`“${quote.content[locale ?? "en"]}”movie- ${
        quote.movie?.title[locale ?? "en"]
      }. (${quote.movie?.release_date})`}</p>
      <Image
        alt={"movie" + quote.id}
        src={
          quote.image
            ? quote.image
            : `https://picsum.photos/id/${quote.id * 8}/200/300`
        }
        width={400}
        height={400}
        className="w-[50rem] h-[28rem] object-contain object-center rounded-lg"
      />
      <div className="flex items-center gap-5 mt-2">
        <div className="flex items-center gap-2 cursor-pointer">
          <p className="font-bold">{quote.comments.length}</p>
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

export default QuoteCard;
