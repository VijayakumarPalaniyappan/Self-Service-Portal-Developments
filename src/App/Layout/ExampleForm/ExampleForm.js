import React, { useState, useEffect } from 'react';
import { DashboardPanel, StatusBadge, Button, InfoList, Chart } from '../../Atoms';
import * as d3 from 'd3';

const ExampleForm = () => {
  const BALANCE_HEADER = (
    <div className="d-flex flex-row justify-content-between">
      <span className="d-flex flex-row align-items-center justify-content-between">
        <h3 className="m-0">Current Balance</h3>
        <StatusBadge text="Not Paid" className="ml-2" />
      </span>
      <Button rounded outline>
        Make a Payment
      </Button>
    </div>
  );

  const BALANCE_INFO = [
    {
      label: 'Amount Billed',
      value: '$5,500.00',
    },
    {
      label: 'Past Due Amount',
      value: '$1000.00',
    },
    {
      label: 'Payments & Credits',
      value: '$0.00',
    },
  ];

  const INVOICE_INFO = [
    {
      label: 'Invoice Number',
      value: '71241412',
    },
    {
      label: 'Invoicing Date',
      value: '06/01/2020',
    },
    {
      label: 'Invoicing Frequency',
      value: 'Monthly',
    },
  ];
  const generateData = (value, length = 5) =>
    d3.range(length).map((item, index) => ({
      date: index,
      value: value === null || value === undefined ? 5 : value,
    }));
  let a = generateData(0);
  console.log('data a', a);
  const [data, setData] = useState(a);
  

  useEffect(() => {
    if (!data){
      setData(generateData());
      console.log(data)
    }
    //console.log('data', JSON.stringify(data));
  }, [data]);

  console.log(data);

  return (
    <div className="container">
      <DashboardPanel header={BALANCE_HEADER}>
        <div className="container">
          <div className="row">
            <div className="px-2 col-md-3">
              <DashboardPanel>
                <InfoList list={BALANCE_INFO} />
              </DashboardPanel>
            </div>
            <div className="px-2 col-md-3">
              <DashboardPanel>
                <InfoList list={INVOICE_INFO} />
              </DashboardPanel>
            </div>
            <div className="px-2 col-md-3">
              <DashboardPanel></DashboardPanel>
            </div>
          </div>
          <div className="row">
            <DashboardPanel>
              <Chart data={data} width={200} height={200} innerRadius={60} outerRadius={100} />
            </DashboardPanel>
          </div>
        </div>
      </DashboardPanel>
    </div>
  );
};

export default ExampleForm;
