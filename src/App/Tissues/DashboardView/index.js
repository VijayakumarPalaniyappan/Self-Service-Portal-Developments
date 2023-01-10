import React, { useState, useEffect } from 'react';
import { DashboardPanel, StatusBadge, Button, InfoList } from '../../Atoms';
import * as d3 from 'd3';
import { useHistory } from 'react-router-dom';

const DashboardView = (props) => {
  let history = useHistory();
  const handleClick = (event) => {
    event.preventDefault();

    history.push('/addEmployee');
  };
  const BALANCE_HEADER = (
    <div className="d-flex flex-row justify-content-between">
      <span className="d-flex flex-row align-items-center justify-content-between">
        <h3 className="m-0">WynsureWeb124</h3>
        <StatusBadge text="Active" className="ml-2" />
      </span>
      <Button rounded outline onClick={handleClick}>
        Add an Employee
      </Button>
    </div>
  );

  const BALANCE_INFO = [
    {
      label: 'Address',
      value: 'Street1,',
    },
    {
      label: '',
      value: 'NewYork,',
    },
    {
      label: '',
      value: 'NewYork, USA - 10001',
    },
  ];

  const INVOICE_INFO = [
    {
      label: 'Client ID',
      value: '0000000120',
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
    setData(generateData());
    console.log('data', JSON.stringify(data));
  }, [!data]);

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
            {/* <div className="px-2 col-md-3">
              <DashboardPanel></DashboardPanel>
            </div> */}
          </div>
        </div>
      </DashboardPanel>
    </div>
  );
};

export default DashboardView;
