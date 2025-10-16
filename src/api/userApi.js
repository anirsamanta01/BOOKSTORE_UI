import axios from 'axios';

const API = axios.create({
  baseURL: 'https://react-native-bookstore-server.onrender.com/api/v1',
  headers: {
    'Content-Type': 'application/json',
  },
});

export default API;
