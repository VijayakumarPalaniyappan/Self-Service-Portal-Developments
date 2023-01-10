import React from 'react';
import { Button } from '../../Atoms';
import { useSelector } from 'react-redux';

const ExportButton = (props) => {
  const { data, tableRow, tableHeader, content } = props;
  let { data: constantsList } = useSelector((storeState) => storeState.entities.constants);

  function saveAs(uri, filename) {
    var link = document.createElement('a');
    if (typeof link.download === 'string') {
      document.body.appendChild(link);
      link.download = filename;
      link.href = uri;
      link.click();
      document.body.removeChild(link);
    } else {
      // eslint-disable-next-line no-restricted-globals
      location.replace(uri);
    }
  }

  const exportResults = () => {
    //method to structure the table data in csv format
    //table header and table row is read from json configuration in node and passed by the parent component as props
    //data is data to be converted in csv format
    var str = '';
    var line = '';
    if (tableHeader) {
      line = tableHeader.map((col) => col.value).join();
      str += line + '\r\n';
      line = '';
    }

    //mapping rows in csv format
    data.forEach((pickerData) => {
      tableRow.forEach((item) => {
        let { displayName = '' } = item.config || {};
        let displayValue = (item.value && eval(item.value)) || '';
        if (displayName) {
          let obj = constantsList[displayName].find((o) => o.value === displayValue);
          if (obj) displayValue = obj['text'];
        }
        line += displayValue ? JSON.stringify(displayValue) + ',' : ',';
      });
      line.slice(0, line.Length - 1);
      str += line + '\r\n';
      line = '';
    });
    var fileData = {
      mime: 'application/csv',
      filename: props.filename ? props.filename : 'export.csv',
      contents: str,
    };
    var blob = new Blob([fileData.contents], { type: fileData.mime }),
      url = URL.createObjectURL(blob);
    saveAs(url, fileData.filename);
  };

  let title = content ? content : 'Export';
  return (
    <div className="col-sm-12 col-md-3 col-lg-3 col-xl-2 py-2">
      <Button
        className="w-100"
        rounded
        type="submit"
        outline="true"
        onClick={(e) => {
          e.preventDefault();
          exportResults();
        }}
      >
        {title}
      </Button>
    </div>
  );
};

export default ExportButton;
