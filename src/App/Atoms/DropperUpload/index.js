import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { useField } from 'formik';
import Image from '../Image';
import { convertExcelToJson ,convertToBase64} from './Helper';
import ProgressBar from '../ProgressBar/index';
import { Icon } from '../../Atoms';
import { config } from '@fortawesome/fontawesome-svg-core';

let currentId = 0;

function getNewId() {
  // we could use a fancier solution instead of a sequential ID :)
  return ++currentId;
}

const baseStyle = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  padding: '20px',
  borderWidth: 1,
  borderRadius: 2,
  borderColor: '#999999',
  outline: 'none',
  borderStyle: 'dashed',
  backgroundColor: '#f8fcfc',
  color: '#999999',
  transition: 'border .3s ease-in-out',
};

const activeStyle = {
  borderColor: 'purple',
};

const acceptStyle = {
  borderColor: '#00e676',
};

const rejectStyle = {
  borderColor: '#ff1744',
};

function DropperUpload(props) {
  const { name } = props;
  const [_, __, helpers] = useField(name);
  const [files, setFiles] = useState([]);

  const { config = {} } = props.element || {};
  const { browserButton ={},uploadHandleProcess='' } = config;

  const onDrop = useCallback((acceptedFiles, rejectedFiles) => {
    const mappedAcc = acceptedFiles.map((file) => ({ file, errors: [], id: getNewId() }));
    const mappedRej = rejectedFiles.map((r) => ({ ...r, id: getNewId() }));
    if (mappedRej) helpers.setError(files);

    setFiles((curr) => [...curr, ...mappedAcc, ...mappedRej]);
  }, []);

  function custValidators(file){
    let errorsList=[],
    errorsListTemp=[];
    errorsListTemp=[...errorsListTemp,acceptFileValidator(file)]
    errorsListTemp=[...errorsListTemp,largeFileValidator(file)]
    for (const key in errorsListTemp) {
      if (Object.hasOwnProperty.call(errorsListTemp, key)) {
        if(errorsListTemp[key]){
          errorsList=[...errorsList,errorsListTemp[key]]
        }
        
      }
    }
    return errorsList;

  }

  function largeFileValidator(file) {
    if (file.size > browserButton.maxSizeWidth * browserButton.maxSizeHeigth) {
      return {
        code: "file-too-large",
        message: `${browserButton.maxSizeErrorMessage[0]} ${browserButton.maxSizeWidth * browserButton.maxSizeHeigth} ${browserButton.maxSizeErrorMessage[1]}`
      };
    }
  
    return null
  }
  function acceptFileValidator(file) {
    let extn=file.path?(file.path.substr(0,file.path.lastIndexOf('.')),file.path.substr(file.path.lastIndexOf('.')+1,file.path.length)):'pdf';
    if (browserButton.acceptFileLists.indexOf("."+extn) ==-1) {
      return {
        code: "FILE_INVALID_TYPE",
        message: `${ (browserButton?.acceptErrorMessage?.length ) ? browserButton.acceptErrorMessage[0] : `Invalid file type. Please upload valid file`} ${browserButton.acceptFileLists}`
      };
    }
  
    return null
  }

  
  const { getRootProps, getInputProps, isDragActive, isDragAccept, isDragReject } = useDropzone({
    onDrop,
   validator: custValidators,

  // accept: browserButton.acceptFileLists,
  // maxSize: (browserButton.maxSizeWidth * browserButton.maxSizeHeigth),
  });

  const style = useMemo(
    () => ({
      ...baseStyle,
      ...(isDragActive ? activeStyle : {}),
      ...(isDragAccept ? acceptStyle : {}),
      ...(isDragReject ? rejectStyle : {}),
    }),
    [isDragActive, isDragReject, isDragAccept]
  );

  useEffect(() => {
    helpers.setValue(files);
  }, [files]);

  function onUpload(file, processedFileContent) {
    setFiles((curr) =>
      curr.map((fw) => {
        if (fw.file === file) {
          let temp = {...fw}
          temp.file.processedFileContent = processedFileContent
          return temp
        }
        return fw;
      })
    );
  }
  function onDelete(file) {
    setFiles((curr) => curr.filter((fw) => fw.file !== file));
  }

  const fileView = files.map((fileWrapper) => (
    <div className="col-12 file-status my-2" key={fileWrapper.id}>
      <UploadStatus
        file={fileWrapper.file}
        errors={fileWrapper.errors}
        onDelete={onDelete}
        onUpload={onUpload}
        uploadHandleProcess={uploadHandleProcess}
      />
    </div>
  ));

  return (
    <React.Fragment>
      <div className="row py-5">
        <div className="col-12">
          <div {...getRootProps({ style })}>
            <input {...getInputProps()} />

            <div>
              <Image className={`card-header-image align-self-end`} filename={'icon_upload.png'} />{' '}
            </div>
            <div> {browserButton.dropperText}</div>
            <div>Or</div>
            <div>
              <button
                className="btn  py-2 px-4 moreRounded btn-outline-primary primaryOutline "
                type="button"
              >
                {browserButton.label}
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="row mx-0">{fileView}</div>
    </React.Fragment>
  );
}

const UploadStatus = (props) => {
  const { file, onDelete, onUpload, errors = [],uploadHandleProcess } = props;
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const upload = async () => {
      switch (uploadHandleProcess) {
        case 'convertExcelToJson':
          await convertExcelToJson(file, setProgress, onUpload);
          break;
        default:
          await convertToBase64(file, setProgress, onUpload);
          break;
      }
     
    };
    upload();
  }, []);
  return (
    <div className="row">
      {errors.length > 0 && (
        <>
          <div className="col-12 pt-3">
            <FileHeader file={file} onDelete={onDelete} loaderColor="#e13b3b" />
          </div>
          {errors.map((error) => (
            <div className="col-12" key={error.code}>
              <b style={{ color: 'red' }}>{error.message}</b>
            </div>
          ))}
        </>
      )}
      {!errors.length && (
        <div className="col-12 py-3">
          <FileHeader file={file} onDelete={onDelete} loaderColor="#72a800" progress={progress} />
        </div>
      )}
    </div>
  );
};

const FileHeader = (props) => {
  const { file, onDelete, loaderColor } = props;
  return (
    <div className="row">
      <div className="col-12">
        <div className="row">
          <div className="col-6">{file.name}</div>
        </div>
        <div className="row">
          <div className="col-10">
            <ProgressBar
              percentage={100}
              bgColor={loaderColor}
              barStyle={`small-progress-bar`}
              fillerStyle={`small-filler`}
            />
          </div>
          <div className="col-2 mt-n1">
            <Icon
              icon={['fas', 'trash-alt']}
              onClick={() => onDelete(file)}
              className="action delete-cursor"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DropperUpload;
