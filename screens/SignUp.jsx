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
import {userServiceInstance} from '../utility/axios';
import {updateUser} from '../redux/user/userSlice';
import {useDispatch} from 'react-redux';

function SignUp({navigation}) {
  const dispatch = useDispatch();
  const handleSignUp = () => {
    userServiceInstance
      .post('/register', {
        userId: username,
        password: password,
      })
      .then(res => {
        dispatch(updateUser({username: username, password: password}));
        navigation.navigate('Home');
        setUserName('');
        setPassword('');
      })
      .catch(err => {
        Alert.alert('Failed ,Try after Sometime');
      });
  };

  const [username, setUserName] = useState('');
  const [password, setPassword] = useState('');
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
        <Button title="Register" onPress={handleSignUp} />
      </View>
    </SafeAreaView>
  );
}

export default SignUp;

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
