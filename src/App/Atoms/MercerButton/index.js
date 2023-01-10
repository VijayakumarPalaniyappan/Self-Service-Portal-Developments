import React, { useState } from 'react';
import styled, { css } from 'styled-components';

const MercerButton = styled.button`
  /* Adapt the colors based on primary prop */
  background: ${(props) => (props.primary ? '#002C77' : 'white')};
  color: ${(props) => (props.primary ? 'white' : '#002C77')};
font-family: 'NotoSansMedium',
  font-size: 1em;
  margin: 0.0625em;
  padding: 0.25em 1em;
  padding: 0.25rem 0.25rem 0.25rem 0.25rem;
  border: 2px solid #002C77;
  border-radius: 6px;
  hidden:${(props) => (props.hidden) };
`;

export default MercerButton;
