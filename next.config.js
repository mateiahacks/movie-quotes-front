const { i18n } = require("./next-i18next.config");

module.exports = {
  i18n,
  env: {
    BACKEND_URL: process.env.BACKEND_URL,
    MAX_FILE_SIZE: (5 * 1024 * 1024).toString(),
    ACCEPTED_FILE_TYPES: ["image/jpeg", "image/png", "image/webp"].join(","),
  },
  images: {
    domains: ["localhost", "picsum.photos"],
  },
};
