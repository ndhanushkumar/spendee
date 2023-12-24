import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import NavigationBar from '../components/NavigationBar';
import AddButton from '../components/AddButton';
import NewTransaction from './NewTransaction';
import {useState} from 'react';
import TransactionList from '../components/TransactionList';
import {useSelector} from 'react-redux';
import Chart from '../components/Chart';
import Icon from 'react-native-vector-icons/AntDesign';
import {calculateRemaining} from '../utility/util';

const Home = ({navigation}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isRefresh, setIsRefresh] = useState('');
  const data = useSelector(state => state.user.value);
  const [transaction, setTransaction] = useState({
    id: null,
    category: '',
    icon: 'tagso',
    color: 'orange',
    amount: 0,
    reason: '',
    date: '',
    username: data.username,
  });
  const [isEdit, setIsEdit] = useState(false);
  const transactions = useSelector(state => state.transaction.value);

  return (
    <View style={{flexDirection: 'column', flex: 1}}>
      <View style={{alignItems: 'center', marginTop: 10, flex: 1}}>
        <Text style={{fontSize: 25, fontWeight: 'bold'}}>
          {parseFloat(calculateRemaining(transactions).toFixed(2))}
        </Text>
        <Text>All History Cash Flow</Text>
      </View>
      <View style={{flex: 2}}>
        <Chart />
        <View style={styles.overviewSection}>
          <TouchableOpacity
            style={styles.overviewbtn}
            onPress={() => navigation.navigate('Overview')}>
            <Icon name="sharealt" size={12} />
            <Text
              style={{fontSize: 12, marginHorizontal: 3, fontWeight: 'bold'}}>
              Spending Overview
            </Text>
            <Icon name="right" />
          </TouchableOpacity>
        </View>
      </View>
      <View style={{flex: 3}}>
        <TransactionList
          setIsVisible={setIsVisible}
          setTransaction={setTransaction}
          setIsEdit={setIsEdit}
          isVisible={isVisible}
          setIsRefresh={setIsRefresh}
          isRefresh={isRefresh}
        />
      </View>
      <View style={styles.navBar}>
        <AddButton setIsVisible={setIsVisible} setIsEdit={setIsEdit} />
        <NewTransaction
          isVisible={isVisible}
          setIsVisible={setIsVisible}
          transaction={transaction}
          setTransaction={setTransaction}
          isEdit={isEdit}
        />
        <NavigationBar />
      </View>
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({
  navBar: {
    flex: 1,
  },
  overviewSection: {
    alignItems: 'center',
  },
  overviewbtn: {
    backgroundColor: 'lightgray',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    top: 20,
    borderRadius: 50,
    padding: 5,
  },
});
