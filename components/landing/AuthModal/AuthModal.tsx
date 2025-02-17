import { useRouter } from "next/router";
import Modal from "react-modal";
import { Props } from "./types";
import { XIcon } from "@/components/icons";
import Link from "next/link";

const AuthModal: React.FC<Props> = ({ children }) => {
  const { push } = useRouter();

  return (
    <Modal
      isOpen={true}
      overlayClassName={"modal-overlay"}
      onAfterOpen={() => (document.body.style.overflow = "hidden")}
      shouldCloseOnOverlayClick={true}
      onAfterClose={() => (document.body.style.overflow = "auto")}
      onRequestClose={() => push("/")}
      ariaHideApp={false}
      className={
        "px-10 md:px-28 rounded-lg py-14 flex flex-col gap-4 bg-dark-blue absolute-center"
      }
    >
      {children}
      <Link href={"/"} className="absolute right-5 top-5 cursor-pointer">
        <XIcon />
      </Link>
    </Modal>
  );
};

export default AuthModal;
