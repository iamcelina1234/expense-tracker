import React, { useEffect, useState } from 'react'
import CustomPieChart from '../Charts/CustomPieChart'

const COLORS = ["#875CF5","#FA2C37","#FF6900","#4F39F6"];

const RecentIncomeWithChart = ({data,totalIncome}) => {
    const [chartData,setChartData] = useState([]);

    const prepareChartData = () => {
      if (!data || data.length === 0) {
      // agar transactions empty hain, to fallback slice banayenge
      setChartData([
        { name: "Salary", amount: totalIncome }
      ]);
    } else {
        const dataArr = data?.map((item)=> ({
            name: item?.source,
            amount: item?.amount,
        }));
        setChartData(dataArr);
    };
  };
    useEffect(()=> {
       prepareChartData();

       return () => {};
    },[data]);

    console.log("chartData state:", chartData);

  return (
    < div className='card'>
        <div className='flex items-center justify-center'>
            <h5 className='text-lg'>Last 60 Days Income</h5>
        </div>
      <CustomPieChart
      data={chartData}
      label="Total Income"
      totalAmount={`$${totalIncome}`}
      showTextAnchor
      colors={COLORS}
      />
    </div>
  )
}

export default RecentIncomeWithChart;
