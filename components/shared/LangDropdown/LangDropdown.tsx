import { LangArrow } from "@/components";

const LangDropdown = () => {
  return (
    <div className="flex items-center gap-3 cursor-pointer">
      <p className="text-sm">Eng</p>
      <LangArrow />
    </div>
  );
};

export default LangDropdown;
