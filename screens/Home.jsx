import {SafeAreaView, ScrollView, StyleSheet, Text, View} from 'react-native';
import NavigationBar from '../components/NavigationBar';
import Transaction from '../components/Transaction';
import {data} from '../utility/data';
import AddButton from '../components/AddButton';
import NewTransaction from './NewTransaction';
import {useState} from 'react';
import TransactionList from '../components/TransactionList';
import {useSelector} from 'react-redux';

const Home = () => {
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

  return (
    <View style={{flexDirection: 'column', flex: 1}}>
      <View style={{alignItems: 'center', marginTop: 10, flex: 0.56}}>
        <Text style={{fontSize: 25, fontWeight: 'bold'}}>761.17</Text>
        <Text>All History Cash Flow</Text>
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
    flex: 0.5,
  },
});
