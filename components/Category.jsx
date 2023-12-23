import {BottomSheet, Text} from '@rneui/themed';
import React from 'react';
import {TouchableOpacity, View} from 'react-native';

import Icon from 'react-native-vector-icons/AntDesign';
const Category = ({
  showCategory,
  setShowCategory,
  transaction,
  setTransaction,
}) => {
  const categories = [
    {
      name: 'Food',
      icon: 'rest',
      color: 'orange',
    },
    {
      name: 'Travel',
      icon: 'rocket1',
      color: '#f20aac',
    },
    {
      name: 'Home',
      icon: 'home',
      color: 'brown',
    },
    {
      name: 'Shopping',
      icon: 'shoppingcart',
      color: 'purple',
    },
  ];
  return (
    <View>
      <BottomSheet
        isVisible={showCategory}
        onBackdropPress={() => setShowCategory(false)}>
        <View
          style={{
            backgroundColor: '#fff',
            display: 'flex',
            flexDirection: 'row',
            flexWrap: 'wrap',
            justifyContent: 'center',
            minHeight: 150,
          }}>
          {categories.map((category, i) => (
            <TouchableOpacity
              key={i}
              onPress={() => {
                setTransaction({
                  ...transaction,
                  category: category.name,
                  icon: category.icon,
                  color: category.color,
                });
                setShowCategory(false);
              }}>
              <View style={{marginTop: 40, marginHorizontal: 20}}>
                <Icon name={category.icon} color={category.color} size={35} />
                <Text>{category.name}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </BottomSheet>
    </View>
  );
};

export default Category;
