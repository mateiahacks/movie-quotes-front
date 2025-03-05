const { i18n } = require("./next-i18next.config");

module.exports = {
  i18n,
  env: {
    BACKEND_URL: process.env.BACKEND_URL,
    PUSHER_KEY: process.env.PUSHER_KEY,
    PUSHER_CLUSTER: process.env.PUSHER_CLUSTER,
    MAX_FILE_SIZE: 5 * 1024 * 1024,
    ACCEPTED_FILE_TYPES: ["image/jpeg", "image/png", "image/webp"],
  },
  images: {
    domains: [process.env.BACKEND_DOMAIN, "picsum.photos"],
  },
};
