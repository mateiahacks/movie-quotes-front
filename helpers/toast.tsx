import { ToastSuccessIcon, XIcon } from "@/components";
import { toast } from "react-toastify";

export const toastSuccess = (description: string) => {
  toast.success(
    <div className="w-full flex items-center justify-between gap-4 bg-[#BADBCC]">
      <div className="flex gap-3">
        <ToastSuccessIcon className="mt-1" />
        <p className="text-lg z-10">{description}</p>
      </div>
      <XIcon
        fill="gray"
        onClick={() => toast.dismiss()}
        className="cursor-pointer"
      />
    </div>,
    {
      icon: false,
      hideProgressBar: true,
    }
  );
};
