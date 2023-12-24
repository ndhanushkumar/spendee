import {Text, View} from 'react-native';
import {BarChart} from 'react-native-gifted-charts';
import {useSelector} from 'react-redux';
import {formatbarChartData} from '../utility/util';

const Chart = () => {
  const transactions = useSelector(state => state.transaction.value);
  const data = formatbarChartData(transactions);
  return (
    <View style={{alignItems: 'center', marginLeft: 10}}>
      <View>
        <Text style={{fontWeight: 'bold', marginTop: -15}}>
          Spending by Date
        </Text>
      </View>
      <BarChart
        data={data}
        barWidth={22}
        noOfSections={4}
        barBorderRadius={4}
        stepHeight={30}
        frontColor="orange"
        yAxisThickness={0}
        xAxisThickness={0}
        isAnimated
      />
    </View>
  );
};

export default Chart;
