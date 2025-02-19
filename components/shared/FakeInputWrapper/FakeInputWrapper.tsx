import { FakeInputWrapperProps } from "./types";

const FakeInputWrapper: React.FC<FakeInputWrapperProps> = ({ children }) => {
  return (
    <div className="w-full flex items-center gap-5">
      {children}
      <span className="h-full text-center mt-8 cursor-pointer text-md">
        Edit
      </span>
    </div>
  );
};

export default FakeInputWrapper;
