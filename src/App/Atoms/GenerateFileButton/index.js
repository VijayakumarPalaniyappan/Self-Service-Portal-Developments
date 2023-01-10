import React from 'react';
import { Button } from '../../Atoms';
import XLSX from 'xlsx';
import { saveAs } from 'file-saver';

const GenerateFileButton = (props) => {
  const { element } = props;
  const { values = [], config = {}, label } = element || {};
  let { generalInfo,fileGenerateInfo,headerConfig } = config;
  fileGenerateInfo=fileGenerateInfo||{
    "fileName":"generatedFile",
    "sheetName":"sheet1",
    "extensionType":"xlsx"

  };
  if (generalInfo) generalInfo.CreatedDate = new Date();
  let wb = XLSX.utils.book_new();

  // Adding file name and other configurations
  wb.Props = generalInfo || {};
  wb.SheetNames.push(fileGenerateInfo.sheetName);
  let ws = XLSX.utils.json_to_sheet(values, { header: headerConfig || [] });
  wb.Sheets[fileGenerateInfo.sheetName] = ws;
  let wbout = XLSX.write(wb, { bookType: fileGenerateInfo.extensionType, type: 'binary' }, [{ bold: true }]);

  const s2ab = (s) => {
    let buf = new ArrayBuffer(s.length);
    let view = new Uint8Array(buf);
    for (let i = 0; i < s.length; i++) view[i] = s.charCodeAt(i) & 0xff;
    return buf;
  };

  /** function to export excel file based on given configuration */
  const exportXls = () => {
    saveAs(new Blob([s2ab(wbout)], { type: 'application/octet-stream' }), fileGenerateInfo.fileName+"."+fileGenerateInfo.extensionType);
  };

  let title = label ? label : 'GenerateFile';
  return (
    <div className="GenerateFileBtnWrapper">
      <Button
        className=""
        stopClick="false"
        rounded
        type="button"
        outline="true"
        onClick={(e) => {
          e.preventDefault();
          exportXls();
        }}
      >
        {title}
      </Button>
    </div>
  );
};

export default GenerateFileButton;
