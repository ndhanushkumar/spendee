import React, {useEffect, useState} from 'react';

import {Alert, FlatList, View} from 'react-native';
import {ScrollView} from 'react-native-gesture-handler';
import {Text} from '@rneui/themed';
import Transaction from './Transaction';
import {data} from '../utility/data';
import {transactionInstance} from '../utility/axios';

const TransactionList = ({
  isVisible,
  setIsVisible,
  setTransaction,
  setIsEdit,
  setIsRefresh,
  isRefresh,
}) => {
  const [transactions, setTransactions] = useState([]);
  useEffect(() => {
    transactionInstance
      .get('/get/dhanush')
      .then(data => {
        setTransactions(data.data);
      })
      .catch(err => Alert.alert(err.message));
  }, [isVisible, isRefresh]);

  const groupedData = transactions.reduce((result, obj) => {
    const key = obj.date;
    if (!result[key]) {
      result[key] = [];
    }
    result[key].push(obj);
    return result;
  }, {});

  // Convert the grouped data into an array (if needed)
  const groupedArray = Object.entries(groupedData).map(([date, values]) => ({
    date,
    values,
  }));
  const groupedArray_data = groupedArray.map(g => {
    const total = g.values.reduce(
      (accumulator, currentValue) => accumulator + Number(currentValue.amount),
      0,
    );
    g.total = total;

    return g;
  });

  return (
    <View>
      <ScrollView>
        {groupedArray_data.map((t, i) => (
          <View key={i}>
            <View
              style={{
                width: '100%',
                height: 25,
                backgroundColor: '#cecfca',
                flexDirection: 'row',
              }}>
              <Text
                style={{
                  fontSize: 14,
                  fontWeight: '700',
                  color: '#fff',
                  margin: 4,
                  flex: 3,
                }}>
                {t.date}
              </Text>
              <Text
                style={{
                  fontSize: 14,
                  fontWeight: '700',
                  color: '#fff',
                  margin: 4,
                  flex: 0.5,
                }}>
                ₹ {t.total}
              </Text>
            </View>

            <View>
              {t.values.map((value, j) => (
                <View>
                  <Transaction
                    key={j}
                    t={value}
                    setIsVisible={setIsVisible}
                    setTransaction={setTransaction}
                    setIsEdit={setIsEdit}
                    setIsRefresh={setIsRefresh}
                  />
                </View>
              ))}
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

export default TransactionList;
