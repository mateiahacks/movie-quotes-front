import { useTranslation } from "react-i18next";

const Footer: React.FC = () => {
  const { t } = useTranslation();
  return (
    <div className="absolute bottom-0 left-0 w-full bg-background-dark uppercase text-[0.4rem] py-2 text-text-light font-bold pl-7 md:text-[0.8rem] md:py-5 md:pl-16">
      <p>{t("© 2022 MOVIE QUOTES. ALL RIGHTS RESERVED")}</p>
    </div>
  );
};
export default Footer;
