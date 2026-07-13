// const BASE_URL="https://devmeet-5oxo.onrender.com";
export const BASE_URL =
  location.hostname === "localhost"
    ? "http://localhost:3000/api"
    : "/api";
