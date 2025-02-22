import React from "react";
import { Props } from "./types";

const MoviePageHeader: React.FC<Props> = ({ movieCount, t }) => {
  return (
    <div>
      <h2 className="text-lg font-semibold">{`${t("my-list-of-movies")} (${t(
        "total"
      )} ${movieCount})`}</h2>
    </div>
  );
};

export default MoviePageHeader;
