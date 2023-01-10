import React from 'react';
import PropTypes from 'prop-types';



const Video = (props) => {
    const {
        width,
        id,
        height,
        src,
        type,
        style,
    } = props;
    return (
        
<video controls width="100%" id={id}>
      <source src = {src} />
      Sorry, your browser doesn't support embedded videos.
    </video>

        /*<video src={src} type ={type} controls width={width} height={height}>
           
        </video>*/

    );
};
Video.propTypes = {
    width: PropTypes.number,
    height: PropTypes.number,
    src: PropTypes.string,
    type: PropTypes.string,
    style: PropTypes.string,
    id: PropTypes.string
    
};
Video.defaultProps = {
    width: '1030',
    height: '720',
    src: {},
    
    type: 'video/mp4'
};

export default Video