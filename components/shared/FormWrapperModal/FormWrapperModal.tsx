import React from "react";
import Modal from "react-modal";
import { Props } from "./types";
import { XIcon } from "@/components/icons";
import { cn } from "@/helpers";

const FormWrapperModal: React.FC<Props> = ({
  className,
  children,
  show,
  toggleShow,
}) => {
  return (
    <Modal
      isOpen={show}
      overlayClassName={"modal-overlay"}
      onAfterOpen={() => (document.body.style.overflow = "hidden")}
      shouldCloseOnOverlayClick={true}
      onAfterClose={() => (document.body.style.overflow = "auto")}
      onRequestClose={toggleShow}
      ariaHideApp={false}
      className={cn(
        "max-h-screen overflow-auto md:w-[45%] rounded-lg pb-8 flex flex-col gap-4 bg-background-dark absolute top-0 left-0 w-full md:absolute-center text-white",
        className
      )}
    >
      {children}
      <XIcon
        className="absolute right-5 top-5 cursor-pointer"
        onClick={toggleShow}
      />
    </Modal>
  );
};

export default FormWrapperModal;
