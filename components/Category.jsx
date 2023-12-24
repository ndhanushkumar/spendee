import {BottomSheet, Text} from '@rneui/themed';
import React, {useState} from 'react';
import {TouchableOpacity, View} from 'react-native';
import {SegmentedControls} from 'react-native-radio-buttons';

import Icon from 'react-native-vector-icons/AntDesign';
import {categories, type} from '../utility/data';
import SegmentedControl from '@react-native-segmented-control/segmented-control';
const Category = ({
  showCategory,
  setShowCategory,
  transaction,
  setTransaction,
}) => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  return (
    <View>
      <BottomSheet
        isVisible={showCategory}
        onBackdropPress={() => setShowCategory(false)}>
        <View>
          <SegmentedControl
            values={type}
            selectedIndex={selectedIndex}
            onChange={event => {
              setSelectedIndex(event.nativeEvent.selectedSegmentIndex);
            }}
          />
        </View>
        <View
          style={{
            backgroundColor: '#fff',
            display: 'flex',
            flexDirection: 'row',
            flexWrap: 'wrap',

            minHeight: 150,
          }}>
          {categories
            .filter(item => item.type === type[selectedIndex])
            .map((category, i) => (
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
                <View
                  style={{
                    height: 50,
                    width: 50,
                    marginTop: 40,
                    marginHorizontal: 20,
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: '#F6F8F9',
                    borderRadius: 30,
                  }}>
                  <Icon name={category.icon} color={category.color} size={35} />
                  <Text style={{fontSize: 8, fontWeight: '600'}}>
                    {category.name}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
        </View>
      </BottomSheet>
    </View>
  );
};

export default Category;
