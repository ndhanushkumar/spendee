import {categories} from './data';

export const formatData = transactions => {
  const groupedData = transactions.reduce((result, obj) => {
    const key = obj.date;
    if (!result[key]) {
      result[key] = [];
    }
    result[key].push(obj);
    return result;
  }, {});

  // Convert the grouped data into an array (if needed)
  const groupedArray = Object.entries(groupedData).map(([date, values]) => ({
    date,
    values,
  }));
  const groupedArray_data = groupedArray.map(g => {
    const total = g.values
      .filter(
        value => value.category !== 'Salary' && value.category !== 'Returns',
      )
      .reduce(
        (accumulator, currentValue) =>
          accumulator + Number(currentValue.amount),
        0,
      );
    g.total = total;

    return g;
  });

  return groupedArray_data;
};

export const formatbarChartData = transactions => {
  const barchartData = [];
  formatData(transactions).map(transaction => {
    let data = {
      value: Number(transaction.total),
      label: transaction.date.slice(0, 2),
    };
    barchartData.push(data);
  });

  return barchartData;
};

export const formatpieChartData = transactions => {
  piechartData = [];

  transactions
    .filter(
      value => value.category !== 'Salary' && value.category !== 'Returns',
    )
    .map(transaction => {
      const index = piechartData.findIndex(
        obj => obj.text === transaction.category,
      );

      if (index === -1) {
        var color = filterCategory(transaction.category)[0].color;
        piechartData.push({
          text: transaction.category,
          value: transaction.amount,
          count: 1,
          color: color,
        });
      } else {
        piechartData[index].value =
          piechartData[index].value + transaction.amount;
        piechartData[index].count = piechartData[index].count + 1;
      }
    });

  return piechartData;
};

export const filterCategory = name => {
  return categories.filter(category => category.name === name);
};

export const calculateRemaining = transactions => {
  const spendings = transactions
    .filter(
      value => value.category !== 'Salary' && value.category !== 'Returns',
    )
    .reduce(
      (accumulator, currentValue) => accumulator + Number(currentValue.amount),
      0,
    );

  const earnings = transactions
    .filter(
      value => value.category === 'Salary' || value.category === 'Returns',
    )
    .reduce(
      (accumulator, currentValue) => accumulator + Number(currentValue.amount),
      0,
    );
  return earnings - spendings;
};
