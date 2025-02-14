import React from "react";
import { CheckboxProps } from "./types";
import { useFormContext } from "react-hook-form";

const Checkbox: React.FC<CheckboxProps> = ({ label, ...props }) => {
  const { register } = useFormContext();

  return (
    <div className="flex gap-3 items-center">
      <input
        type="checkbox"
        className="scale-110"
        {...props}
        {...register(props.name)}
      />
      <label className="text-white">{label}</label>
    </div>
  );
};

export default Checkbox;
