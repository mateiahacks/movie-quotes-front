import React from "react";
import Modal from "react-modal";
import { Props } from "./types";
import { XIcon } from "@/components/icons";

const FormWrapperModal: React.FC<Props> = ({ children, show, toggleShow }) => {
  return (
    <Modal
      isOpen={show}
      overlayClassName={"modal-overlay"}
      onAfterOpen={() => (document.body.style.overflow = "hidden")}
      shouldCloseOnOverlayClick={true}
      onAfterClose={() => (document.body.style.overflow = "auto")}
      onRequestClose={toggleShow}
      ariaHideApp={false}
      className={
        "px-10 md:px-28 rounded-lg py-14 flex flex-col gap-4 bg-dark-blue absolute-center"
      }
    >
      {children}
      <XIcon className="absolute right-5 top-5 cursor-pointer" />
    </Modal>
  );
};

export default FormWrapperModal;
