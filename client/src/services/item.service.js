import api from "./api";

const API_URL = import.meta.env.VITE_ITEM_API;

const createItem = async (data) => {
  return await api.post(`${API_URL}/`, data);
};

const getAllItems = async () => {
  return await api.get(`${API_URL}/`);
};

const getItemById = async (id) => {
  return await api.get(`${API_URL}/${id}`);
};

const ItemService = {
  createItem,
  getAllItems,
  getItemById,
};

export default ItemService;
