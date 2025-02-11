import { useRouter } from "next/router";
import Modal from "react-modal";
import { Props } from "./types";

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
    </Modal>
  );
};

export default AuthModal;
