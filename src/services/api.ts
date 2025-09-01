import axios from 'axios';

const API_URL = 'http://10.102.15.153:5000/api'; // Update if backend is hosted elsewhere

export default API_URL;

export const fetchProducts = async () => {
  const response = await axios.get(`${API_URL}/products`);
  return response.data;
};
