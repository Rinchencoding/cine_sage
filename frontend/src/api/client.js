import axios from "axios";

const client = axios.create({
  baseURL: "https://watchnow-3ups.onrender.com/api",
});

export default client;
