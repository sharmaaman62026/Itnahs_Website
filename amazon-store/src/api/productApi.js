import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:8085/api"
});

export const getAllProducts = async () => {
    const response = await API.get("/products");
    return response.data;
};

export default API;
