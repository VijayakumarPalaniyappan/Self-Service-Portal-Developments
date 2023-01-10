import React from 'react';
import PropTypes from 'prop-types';

const FileDownloader = (props) => {
  const {id, fileName, fileExt, convertText, fileContent, text } = props;

  return (
    <a download={fileName +(fileExt === "" ? "":("." + fileExt))} href={convertText + fileContent}>
      {fileExt === "" ? text : fileName + "." + fileExt }
    </a>
  )
}
FileDownloader.propTypes = {
  id: PropTypes.string,
  fileName: PropTypes.string,
  fileExt: PropTypes.string,
  convertText: PropTypes.string,
  fileContent: PropTypes.string,
  text: PropTypes.string,
};
FileDownloader.defaultProps = {
  id:'',
  fileName:'',
  fileExt:'',
  convertText:'',
  fileContent:'',
  text:'',
};
export default FileDownloader;