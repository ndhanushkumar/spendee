import React, {useState} from 'react';
import {View} from 'react-native';
import AddSheet from '../components/AddSheet';

const NewTransaction = ({
  isVisible,
  setIsVisible,
  transaction,
  setTransaction,
  isEdit,
}) => {
  return (
    <View>
      <AddSheet
        isVisible={isVisible}
        setIsVisible={setIsVisible}
        transaction={transaction}
        setTransaction={setTransaction}
        isEdit={isEdit}
      />
    </View>
  );
};

export default NewTransaction;
