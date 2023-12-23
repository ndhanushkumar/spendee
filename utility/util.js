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
    const total = g.values.reduce(
      (accumulator, currentValue) => accumulator + Number(currentValue.amount),
      0,
    );
    g.total = total;

    return g;
  });

  return groupedArray_data;
};
