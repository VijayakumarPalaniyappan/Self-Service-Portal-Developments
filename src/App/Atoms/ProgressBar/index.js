import React from 'react';
import './styles.css';

const ProgressBar = (props) => {
  let { percentage, bgColor, value , barStyle , fillerStyle} = props;
  if(value && !percentage) percentage = value;
  if(!percentage) percentage = 0;
  return (
    <div className="progress-bar-container">
      <ProgressBarChart barStyle={barStyle} fillerStyle={fillerStyle} bgColor={bgColor}  percentage={percentage} bgColor={bgColor} limit = {props.limit}/>
    </div>
  );
};


const ProgressBarChart  = (props) => {
 
  return (
    <div 
    className= {`${props.barStyle ? props.barStyle : 'progress-bar'}`}
   
    >
      <Filler
        percentage={props.percentage < 100 ? props.percentage : 100}
        bgColor={props.bgColor}
        barStyle={props.barStyle}
        fillerStyle={props.fillerStyle} 
        limit = {props.limit}
      />
    </div>
  );
};

const Filler = (props) => {
  return (
    <div
      className= {props.fillerStyle ? props.fillerStyle : 'filler'}
      style={{
        width: `${props.percentage < 100 ? props.percentage : 100}%`,
        background: `${props.bgColor}`,
      }}
    >
  
  {props.percentage && !props.limit ? props.percentage + '%' : ''}
  {props.limit &&  <div className="ml-4 progress_bar_filler_content">{`${props.limit || ''}`}</div>
 } </div>
  );
};

export default ProgressBar;
