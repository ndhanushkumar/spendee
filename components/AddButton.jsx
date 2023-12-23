import React from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';

const AddButton = ({setIsVisible, setIsEdit}) => {
  return (
    <View>
      <TouchableOpacity
        style={styles.btn}
        onPress={() => {
          setIsVisible(true);
          setIsEdit(false);
        }}>
        <Text style={{fontSize: 35, color: '#fff'}}>+</Text>
      </TouchableOpacity>
    </View>
  );
};

export default AddButton;

const styles = StyleSheet.create({
  btn: {
    width: 50,
    height: 50,
    borderRadius: 100,
    backgroundColor: 'orange',
    bottom: 30,
    right: 10,
    alignSelf: 'flex-end',
    justifyContent: 'center',
    alignItems: 'center',
    opacity: 0.8,
  },
});
