import Image from "next/image";
import useCommentSection from "./useCommentSection";
import { Quote } from "@/types";

const CommentSection: React.FC<{ quote: Quote }> = ({ quote }) => {
  const { user, comment, handleChange, onSubmit, t } = useCommentSection(
    quote.id
  );

  return (
    <div className="pt-5">
      <div className="flex flex-col gap-4 mb-5">
        {quote.comments.map((e) => (
          <div key={e.id} className="flex gap-6 w-full">
            <Image
              alt="profile"
              className="rounded-full object-cover object-center w-12 h-12 mt-1"
              src={e.user.avatar ? e.user.avatar : "/images/default-avatar.png"}
              width={50}
              height={50}
            />
            <div className="space-y-2 text-lg py-3 border-b border-[#EFEFEF4D] w-full">
              <h3 className="font-bold text-lg">{e.user.name}</h3>
              <p>{e.content}</p>
            </div>
          </div>
        ))}
      </div>
      {user && (
        <form className="flex gap-4 items-center" onSubmit={onSubmit}>
          <Image
            alt="profile"
            className="rounded-full object-cover object-center w-12 h-12"
            src={user.avatar ? user.avatar : "/images/default-avatar.png"}
            width={50}
            height={50}
          />
          <input
            type="text"
            placeholder={t("write-comment")}
            className="h-12 text-lg outline-none px-6 w-full bg-grayish-blue rounded-lg"
            value={comment}
            onChange={handleChange}
          />
        </form>
      )}
    </div>
  );
};

export default CommentSection;
