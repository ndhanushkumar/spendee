import React, {useState} from 'react';

import {BottomSheet} from '@rneui/themed';
import {
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import Icon from 'react-native-vector-icons/AntDesign';
import Category from './Category';
import {data} from '../utility/data';
import {transactionInstance} from '../utility/axios';

const AddSheet = ({
  isVisible,
  setIsVisible,
  transaction,
  setTransaction,
  isEdit,
}) => {
  // const [transaction, setTransaction] = useState({
  //   category: '',
  //   icon: 'tagso',
  //   color: 'orange',
  //   amount: 0,
  //   reason: '',
  //   date: '',
  // });

  const [showCategory, setShowCategory] = useState(false);

  const addTransaction = () => {
    transactionInstance
      .post('/new', transaction)
      .then(data => {
        setIsVisible(false);
        setTransaction({
          id: null,
          category: '',
          icon: 'tagso',
          color: 'orange',
          amount: 0,
          reason: '',
          date: '',
          username: 'dhanush',
        });
      })
      .catch(err => Alert.alert(err.message));
  };

  return (
    <View>
      <BottomSheet
        isVisible={isVisible}
        onBackdropPress={() => setIsVisible(false)}>
        <View style={{backgroundColor: '#fff', height: 800}}>
          <View style={{backgroundColor: transaction.color}}>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-around',
                marginTop: 10,
                alignItems: 'baseline',
              }}>
              <Icon
                name="close"
                size={30}
                onPress={() => {
                  setIsVisible(false);
                  setTransaction({
                    category: '',
                    icon: 'tagso',
                    color: 'orange',
                    amount: 0,
                    reason: '',
                    date: '',
                    username: 'dhanush',
                  });
                }}
              />
              <Text style={{flex: 3, textAlign: 'center', fontSize: 18}}>
                {isEdit ? 'Edit a Transaction' : 'Add a Transaction'}
              </Text>
            </View>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                marginHorizontal: 30,
                paddingVertical: 30,
              }}>
              <Icon
                name={transaction.icon}
                size={40}
                onPress={() => setShowCategory(true)}
              />
              <TextInput
                placeholder="0"
                style={{fontSize: 35}}
                value={transaction.amount + ''}
                onChangeText={newAmount =>
                  setTransaction({...transaction, amount: newAmount})
                }
              />
            </View>
          </View>
          <View>
            <View style={styles.input}>
              <Icon name="calendar" size={30} />
              <TextInput
                placeholder="Today"
                style={styles.textInput}
                value={transaction.date}
                onChangeText={newDate => {
                  setTransaction({...transaction, date: newDate});
                }}
              />
            </View>
            <View style={styles.input}>
              <Icon name="edit" size={30} />
              <TextInput
                placeholder="Write Notes"
                style={styles.textInput}
                value={transaction.reason}
                onChangeText={newText =>
                  setTransaction({...transaction, reason: newText})
                }
              />
            </View>
          </View>
          <TouchableOpacity onPress={addTransaction}>
            <View style={[styles.button, {backgroundColor: transaction.color}]}>
              <Text style={{color: '#fff', fontSize: 20}}>
                {isEdit ? 'Edit Transaction' : 'Add Transaction'}
              </Text>
            </View>
          </TouchableOpacity>
        </View>
        <Category
          showCategory={showCategory}
          setShowCategory={setShowCategory}
          transaction={transaction}
          setTransaction={setTransaction}
        />
      </BottomSheet>
    </View>
  );
};

export default AddSheet;

const styles = StyleSheet.create({
  button: {
    margin: 20,
    height: 40,
    borderRadius: 50,

    justifyContent: 'center',
    alignItems: 'center',
    bottom: -430,
  },
  input: {
    padding: 20,
    flexDirection: 'row',
  },
  textInput: {
    flex: 3,
    fontSize: 18,
    marginLeft: 10,
  },
});
