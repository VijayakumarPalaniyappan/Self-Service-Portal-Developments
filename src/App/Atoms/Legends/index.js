import React from 'react';
import './style.css';
import { Icon } from '../../Atoms';

let color = 'gray';

export default class Legends extends React.Component {
  render() {
    return (
      <div className="legend-container">
        <div>
          {' '}
          {this.props.data &&
            this.props.data.labels &&
            this.props.data.labels.map((label, index) => {
              if (this.props.data.datasets && this.props.data.datasets[0].backgroundColor[index]) {
                color = this.props.data.datasets[0].backgroundColor[index];
              }
              return (
                <div key={`legends${index}`} className={`legend-data ${this.props.element?.config?.legendsAlignment || 'legend-data'}`}>
                  <div className=" mr-1">
                    <Icon icon={['fas', 'circle']} color={color} />
                  </div>

                  <div style={{ fontSize: '14px' }}> {label} </div>
                </div>
              );
            })}
        </div>
      </div>
    );
  }
}
