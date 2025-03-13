import { useEffect, RefObject } from "react";

const useClickAway = <T extends HTMLElement>(
  ref: RefObject<T | null>,
  onClickAway: (event: MouseEvent | TouchEvent) => void,
  clickableRef?: RefObject<T | null>
) => {
  useEffect(() => {
    const handleClick = (event: MouseEvent | TouchEvent) => {
      if (
        ref.current &&
        !ref.current.contains(event.target as Node) &&
        !clickableRef?.current?.contains(event.target as Node)
      ) {
        onClickAway(event);
      }
    };

    document.addEventListener("mousedown", handleClick);
    document.addEventListener("touchstart", handleClick);

    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("touchstart", handleClick);
    };
  }, [ref, clickableRef, onClickAway]);
};

export default useClickAway;
