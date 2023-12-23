import React, {useState} from 'react';
import {
  Image,
  StyleSheet,
  Text,
  Touchable,
  TouchableOpacity,
  View,
} from 'react-native';
import Icon from 'react-native-vector-icons/Entypo';
import {menu} from '../utility/data';
const NavigationBar = () => {
  const [isActive, setIsActive] = useState('Timeline');

  return (
    <View style={styles.bar}>
      {menu.map((screen, i) => (
        <TouchableOpacity key={i} onPress={() => setIsActive(screen.title)}>
          <View key={screen.title} style={styles.items}>
            <Icon
              name={screen.icon}
              size={25}
              color={screen.title === isActive ? 'orange' : 'black'}
            />
            <Text
              style={{color: screen.title === isActive ? 'orange' : 'black'}}>
              {screen.title}
            </Text>
          </View>
        </TouchableOpacity>
      ))}
    </View>
  );
};

export default NavigationBar;

const styles = StyleSheet.create({
  bar: {
    bottom: 20,
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 10,
    justifyContent: 'space-evenly',
    position: 'relative',
  },
  items: {
    alignItems: 'center',
  },
});
