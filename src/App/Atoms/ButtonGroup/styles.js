import { createGlobalStyle } from 'styled-components';
export const Styles = createGlobalStyle`
.primaryGroupOutline {
  background-color:${({ theme }) =>
    theme.atoms && theme.atoms.button && theme.atoms.button.primaryGroupOutlineBgColor};
    color:${({ theme }) =>
      theme.atoms && theme.atoms.button && theme.atoms.button.primaryGroupOutlineColor};
  border-color:${({ theme }) =>
    theme.atoms && theme.atoms.button && theme.atoms.button.primaryGroupOutlineColor};
}

.primaryGroupOutline:hover {
  background-color:#ffffff !important;
    color:${({ theme }) =>
      theme.atoms && theme.atoms.button && theme.atoms.button.primaryGroupOutlineColor};
  border-color:${({ theme }) =>
    theme.atoms && theme.atoms.button && theme.atoms.button.primaryGroupOutlineColor};
} 
`;
