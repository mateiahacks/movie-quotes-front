import { LangArrow } from "@/components";
import useLangDropdown from "./useLangDropdown";

const LangDropdown = () => {
  const { ref, isOpen, toggleIsOpen, currentLanguage, changeLanguage } =
    useLangDropdown();

  return (
    <div className="relative cursor-pointer hidden md:flex">
      <div
        className="flex items-center gap-3 cursor-pointer"
        onClick={toggleIsOpen}
      >
        <p className="text-sm">{currentLanguage === "ka" ? "ქარ" : "Eng"}</p>
        <LangArrow />
      </div>
      {isOpen && (
        <div
          className="absolute -bottom-[5.5rem] -left-2 bg-background-dark text-sm w-16 rounded-b-lg"
          ref={ref}
        >
          <div className="lang-option" onClick={() => changeLanguage("en")}>
            Eng
          </div>
          <div className="lang-option" onClick={() => changeLanguage("ka")}>
            ქარ
          </div>
        </div>
      )}
    </div>
  );
};

export default LangDropdown;
