import axios from "axios";

const API = axios.create({
  baseURL: "https://taskplanet-social-backend-dce2.onrender.com/"
,
});

export default API;