import axios from 'axios';

function GetProductApi() {
    const API = axios.create({
        baseURL: import.meta.env.VITE_URL_NAME
    })
  return API.get('/products');
}

export default GetProductApi