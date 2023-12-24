import axios from 'axios';
import {useState} from 'react';
import {
  Alert,
  Button,
  Image,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  Touchable,
  View,
} from 'react-native';
import {Colors} from 'react-native/Libraries/NewAppScreen';
import {userServiceInstance} from '../utility/axios';
import {data} from '../utility/data';
import {useDispatch, useSelector} from 'react-redux';
import {updateUser} from '../redux/user/userSlice';

function Login({navigation}) {
  const [username, setUserName] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useDispatch();

  const handleLogin = () => {
    userServiceInstance
      .post('/login', {
        userId: username,
        password: password,
      })
      .then(res => {
        navigation.navigate('Home');
        dispatch(updateUser({username: username, password: password}));
        setUserName('');
        setPassword('');
      })
      .catch(err => {
        setUserName('');
        setPassword('');
        Alert.alert('Incorrect Username or Password');
      });
  };

  return (
    <SafeAreaView>
      <View style={styles.form}>
        <Image
          source={require('../utility/Spendee.png')}
          style={styles.logo}
          resizeMode="cover"
        />
        <TextInput
          style={styles.input}
          placeholder="Username"
          defaultValue={username}
          onChangeText={newText => setUserName(newText)}
        />
        <TextInput
          style={styles.input}
          placeholder="Password"
          defaultValue={password}
          onChangeText={newText => setPassword(newText)}
        />
        <Button title="Login" onPress={handleLogin} />
        <Button
          title="New User? Register"
          onPress={() => navigation.navigate('SignUp')}
        />
      </View>
    </SafeAreaView>
  );
}

export default Login;

const styles = StyleSheet.create({
  input: {
    width: 300,
    height: 50,
    fontSize: 20,
    borderWidth: 0.5,
    marginBottom: 15,
    padding: 10,
    borderRadius: 10,
  },
  form: {
    height: '100%',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {width: '50%', height: '25%', marginBottom: 20},
});
