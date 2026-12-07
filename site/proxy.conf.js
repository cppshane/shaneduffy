const target = (process.env.API_ORIGIN || "http://127.0.0.1:5000").replace(/\/$/, "");

module.exports = {
  "/api": {
    target,
    secure: false,
    changeOrigin: true,
  },
};
