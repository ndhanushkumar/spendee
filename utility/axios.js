import axios from 'axios';

export const userServiceInstance = axios.create({
  baseURL: 'http://192.168.1.5:6002/api/v1',
});

export const transactionInstance = axios.create({
  baseURL: 'http://192.168.1.5:8080/api/transaction',
});
