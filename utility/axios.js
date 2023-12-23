import axios from 'axios';

export const userServiceInstance = axios.create({
  baseURL: 'http://localhost:6002/api/v1',
});

export const transactionInstance = axios.create({
  baseURL: 'http://localhost:8080/api/transaction',
});
