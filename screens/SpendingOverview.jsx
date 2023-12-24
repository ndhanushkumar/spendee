import React from 'react';
import {FlatList, StyleSheet, View} from 'react-native';
import {Text} from 'react-native';
import {useSelector} from 'react-redux';
import {
  filterCategory,
  formatbarChartData,
  formatpieChartData,
} from '../utility/util';
import {BarChart, PieChart} from 'react-native-gifted-charts';
import {SafeAreaView} from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/AntDesign';
import {categories} from '../utility/data';
import {Divider} from '@rneui/themed';

const SpendingOverview = () => {
  const transactions = useSelector(state => state.transaction.value);
  const data = formatbarChartData(transactions);
  const pieData = formatpieChartData(transactions);
  return (
    <SafeAreaView style={{flex: 1, backgroundColor: 'white'}}>
      <View style={{flex: 1, alignItems: 'center'}}>
        <View>
          <Text style={{fontWeight: 'bold'}}>Spending by Date</Text>
        </View>
        <BarChart
          data={data}
          barWidth={22}
          noOfSections={4}
          barBorderRadius={4}
          stepHeight={30}
          stepValue={50}
          frontColor="orange"
          yAxisThickness={0}
          xAxisThickness={0}
          isAnimated
        />
      </View>
      <View style={{flex: 3, alignItems: 'center'}}>
        <Text style={{fontSize: 20, fontWeight: 'bold'}}> Categories</Text>
        <PieChart
          donut
          showText
          innerRadius={50}
          data={pieData}
          textColor="black"
          textSize={10}
          focusOnPress
        />
        <View style={{flex: 1, borderRadius: 30}}>
          <FlatList
            showsVerticalScrollIndicator={false}
            data={pieData}
            renderItem={({item}) => (
              <View>
                <View style={styles.label}>
                  <View style={{flexDirection: 'row', alignItems: 'center'}}>
                    <Icon
                      name={filterCategory(item.text)[0].icon}
                      color={filterCategory(item.text)[0].color}
                      size={25}
                    />
                    <View
                      style={{
                        marginHorizontal: 5,
                      }}>
                      <Text
                        style={{
                          color: filterCategory(item.text)[0].color,
                        }}>
                        {item.text}
                      </Text>
                      <Text style={{fontSize: 10, color: 'grey'}}>
                        {item.count} Transactions
                      </Text>
                    </View>
                  </View>
                  <Text style={{color: 'red'}}>- ₹{item.value}</Text>
                </View>
                <Divider color="grey" />
              </View>
            )}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

export default SpendingOverview;

const styles = StyleSheet.create({
  label: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '90%',
    paddingVertical: 10,
  },
});
