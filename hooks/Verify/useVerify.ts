import { sendVerificationLink, verifyEmail } from "@/services";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useSearchParams } from "next/navigation";
import { useRouter } from "next/router";
import { useTranslation } from "react-i18next";

export default function useVerify() {
  const params = useSearchParams();
  const { isError, isSuccess, isLoading } = useQuery({
    queryFn: () => verifyEmail(params.get("url") ?? ""),
    queryKey: [],
  });
  const {
    isSuccess: isSent,
    isPending: isSending,
    mutate: send,
  } = useMutation({
    mutationFn: sendVerificationLink,
  });
  const { push } = useRouter();

  const { t } = useTranslation("landing");

  const handleClick = () => {
    if (isSuccess) {
      push("/dashboard/news-feed");
    }
    if (isError) {
      send();
    }
  };

  return {
    t,
    isError,
    isSuccess,
    isLoading,
    params,
    handleClick,
    isSent,
    isSending,
    buttonActive: isSuccess && !isSending,
  };
}
