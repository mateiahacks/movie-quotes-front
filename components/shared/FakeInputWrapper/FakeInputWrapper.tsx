import { FakeInputWrapperProps } from "./types";

const FakeInputWrapper: React.FC<FakeInputWrapperProps> = ({
  children,
  onClickEdit,
}) => {
  return (
    <div className="w-full flex items-center gap-5 border-b border-light-gray md:border-none">
      {children}
      <span
        className="h-full text-center mt-8 cursor-pointer text-md"
        onClick={onClickEdit}
      >
        Edit
      </span>
    </div>
  );
};

export default FakeInputWrapper;
