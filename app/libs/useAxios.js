import axios from "axios";
import https from "https";

const httpsAgent = new https.Agent({
  rejectUnauthorized: false,
});

export const api = axios.create({
  baseURL: "https://localhost:44308",
  httpsAgent,
});

