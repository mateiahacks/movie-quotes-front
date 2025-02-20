const { i18n } = require("./next-i18next.config");

module.exports = {
  i18n,
  env: {
    BACKEND_URL: process.env.BACKEND_URL,
  },
  images: {
    domains: ["placehold.co"],
    domains: ["localhost"],
  },
};
