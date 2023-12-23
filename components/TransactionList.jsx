import React, {useEffect, useState} from 'react';

import {Alert, FlatList, View} from 'react-native';
import {ScrollView} from 'react-native-gesture-handler';
import {Text} from '@rneui/themed';
import Transaction from './Transaction';
import {transactionInstance} from '../utility/axios';
import {useSelector} from 'react-redux';
import {formatData} from '../utility/util';

const TransactionList = ({
  isVisible,
  setIsVisible,
  setTransaction,
  setIsEdit,
  setIsRefresh,
  isRefresh,
}) => {
  const [transactions, setTransactions] = useState([]);
  const data = useSelector(state => state.user.value);
  useEffect(() => {
    transactionInstance
      .get(`/get/${data.username}`)
      .then(data => {
        setTransactions(data.data);
      })
      .catch(err => Alert.alert(err.message));
  }, [isVisible, isRefresh]);

  const groupedArray_data = formatData(transactions);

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
