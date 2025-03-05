import { DashboardLayout, ProfileForm } from "@/components";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import { useProfile } from "@/hooks";

const Profile = () => {
  const { t } = useProfile();

  return (
    <DashboardLayout>
      <div className="text-white mt-2 ml-56 w-full flex flex-col items-center">
        <h2 className="hidden md:block text-xl font-semibold ml-16 w-1/2">
          {t("my-profile")}
        </h2>
        <ProfileForm />
      </div>
    </DashboardLayout>
  );
};

export default Profile;

export async function getStaticProps({ locale }: { locale: string }) {
  return {
    props: {
      ...(await serverSideTranslations(locale, [
        "errors",
        "profile",
        "landing",
      ])),
    },
  };
}
