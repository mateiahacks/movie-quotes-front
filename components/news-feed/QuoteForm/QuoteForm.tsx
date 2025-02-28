import Image from "next/image";
import useQuoteForm from "./useQuoteForm";

const QuoteForm = () => {
  const { user } = useQuoteForm();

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
      </div>
    )
  );
};

export default QuoteForm;
