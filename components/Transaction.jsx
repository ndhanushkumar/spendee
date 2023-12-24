import React, {useRef} from 'react';
import {
  Alert,
  Button,
  Text,
  TouchableOpacity,
  View,
  useColorScheme,
} from 'react-native';
import {Swipeable} from 'react-native-gesture-handler';

import Icon from 'react-native-vector-icons/AntDesign';
import {data} from '../utility/data';
import {transactionInstance} from '../utility/axios';

const Transaction = ({
  t,
  setIsVisible,
  setTransaction,
  setIsEdit,
  setIsRefresh,
}) => {
  const actionRef = useRef();
  const handleEdit = () => {
    setTransaction({
      id: t.id,
      category: t.category,
      icon: t.icon,
      color: t.color,
      amount: t.amount,
      reason: t.reason,
      date: t.date,
      username: t.username,
    });
    actionRef.current.close();
    setIsVisible(true);
    setIsEdit(true);
  };
  const handleDelete = () => {
    transactionInstance
      .delete(`/delete/${t.id}`)
      .then(res => {
        Alert.alert('Record Deleted Successfully');
        setIsRefresh(new Date());
      })
      .catch(err => Alert.alert('Some Error Occurred Try after sometime'))
      .finally(() => actionRef.current.close());
  };
  const rightRenderItems = () => {
    return (
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
        <TouchableOpacity
          onPress={() => {
            handleEdit();
          }}>
          <Icon
            name="edit"
            size={25}
            style={{marginHorizontal: 10}}
            color={t.color}
          />
        </TouchableOpacity>
        <TouchableOpacity onPress={handleDelete}>
          <Icon
            name="delete"
            size={25}
            style={{marginHorizontal: 10}}
            color="red"
          />
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <Swipeable
      renderRightActions={rightRenderItems}
      renderLeftActions={rightRenderItems}
      ref={actionRef}>
      <View
        style={{flexDirection: 'row', padding: 15, backgroundColor: '#fff'}}>
        <View style={{flex: 0.5}}>
          <Icon name={t.icon} size={30} color={t.color} />
        </View>

        <View style={{flex: 3}}>
          <Text style={{fontSize: 16, fontWeight: '600'}}>{t.category}</Text>
          <Text>{t.reason}</Text>
        </View>
        <Text style={{flex: 0.8, fontSize: 14, fontWeight: '600'}}>
          ₹ {t.amount}
        </Text>
      </View>
    </Swipeable>
  );
};

export default Transaction;
