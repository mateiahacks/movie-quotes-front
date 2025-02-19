import { PropsWithChildren } from "react";

export type FakeInputWrapperProps = {
  onClickEdit: () => void;
} & PropsWithChildren;
