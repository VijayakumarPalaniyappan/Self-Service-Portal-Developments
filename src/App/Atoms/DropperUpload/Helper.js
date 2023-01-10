import XLSX from 'xlsx';

const convertExcelToJson = (file, progressing, onUpload) => {
  var reader = new FileReader();
  reader.onload = function (e) {
    if (e.lengthComputable) {
      const percentage = (e.loaded / e.total) * 100;
      progressing(Math.round(percentage));
    }
    processExcel(reader.result, onUpload, file);
  };
  reader.readAsBinaryString(file);
};

const processExcel = (data, onUpload, file) => {
  return new Promise((resolve, reject) => {
    let readedData = XLSX.read(data, { type: 'binary' });
    const wsname = readedData.SheetNames[0];
    const ws = readedData.Sheets[wsname];

    /* Convert array to json*/
    const dataParse = XLSX.utils.sheet_to_json(ws, { header: false });
    console.log(dataParse);
    onUpload(file, dataParse);
  });
};

const convertToBase64 = (file, progressing, onUpload) => {
  getBase64(file, progressing)
    .then(result => {
      //file["base64"] = result;
      // console.log("File Is", file);
      onUpload(file, result);
    })
    .catch(err => {
      // console.log(err);
    });
};

const getBase64 =  (file, progressing) => {
  return new Promise(resolve => {
    let fileInfo;
    let baseURL = "";
    // Make new FileReader
    let reader = new FileReader();
    
    // Convert the file to base64 text
    reader.readAsDataURL(file);

    // on reader load somthing...
    reader.onload = (e) => {
      if (e.lengthComputable) {
        const percentage = (e.loaded / e.total) * 100;
        progressing(Math.round(percentage));
      }
      // Make a fileInfo Object
      console.log("Called", reader);
      baseURL = reader.result.substring(reader.result.indexOf(',')+1);
      console.log(baseURL);
      resolve(baseURL);
    };
    // console.log(fileInfo);
  });
};

export { convertExcelToJson, processExcel,convertToBase64 };
