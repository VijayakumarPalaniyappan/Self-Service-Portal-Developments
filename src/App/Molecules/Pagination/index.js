import React from 'react';
import { Icon, Select } from '../../Atoms';
import './styles.css';

const Pagination = (props) => {
  const {
    paginationConfig,
    maxLength,
    setMaxLength,
    range,
    setRange,
    maxLimitReached,
    minLimitReached,
    resultCount,
  } = props;
  const { minRange, maxRange } = range;
  let minIconClass = minLimitReached ? 'iconDisabled' : 'icon';
  let maxIconClass = maxLimitReached ? 'iconDisabled' : 'icon';
  let maxRecords = resultCount < maxRange ? resultCount : maxRange;
  return (
    <div className="d-flex flex-row align-items-center">
      <span className="PaginationSpanText col-2">{`Displaying ${minRange} - ${maxRecords} records`}</span>
      <Icon
        icon={['fas', 'angle-left']}
        size="2x"
        className={`${minIconClass} mx-4`}
        onClick={() =>
          setRange({
            minRange: minRange - parseInt(maxLength),
            maxRange: maxRange - parseInt(maxLength),
          })
        }
      ></Icon>
      <Icon
        icon={['fas', 'angle-right']}
        size="2x"
        className={`${maxIconClass} mx-4`}
        onClick={() =>
          setRange({
            minRange: minRange + parseInt(maxLength),
            maxRange: maxRange + parseInt(maxLength),
          })
        }
      ></Icon>
      <Select
        label=""
        defaultValue={paginationConfig.defaultValue}
        value={maxLength}
        onChange={(e) => {
          setMaxLength(e.target.value);
        }}
        options={paginationConfig.options}
        leftTextAddOn={paginationConfig.leftTextAddOn}
      />
    </div>
  );
};

export default Pagination;
