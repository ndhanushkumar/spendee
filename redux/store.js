import {configureStore} from '@reduxjs/toolkit';
import userReducer from '../redux/user/userSlice';
import transactionReducer from './transaction/transactionSlice';
export default configureStore({
  reducer: {
    user: userReducer,
    transaction: transactionReducer,
  },
});
