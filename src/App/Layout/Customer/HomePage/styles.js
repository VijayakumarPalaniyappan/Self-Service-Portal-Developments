/* .groupInfoWrapper {
  background-color: #ededed;
} */
import { createGlobalStyle } from 'styled-components';
export const Styles = createGlobalStyle`
.panel-card-border {
  padding: 1.875rem;
  margin-bottom: 1.875rem;
  border-radius: 0.3rem;
  background-color: #ffffff;
}
.edit-toggle {
  width: 1.25rem;
  height: 1.31rem;
  font-family: FontAwesome5Pro;
  font-size: 1.25rem;
  font-weight: 300;
  font-stretch: normal;
  font-style: normal;
  line-height: 0.78;
  letter-spacing: normal;
  text-align: left;
  color: #1a88e2;
  margin-left: auto;
}
.reportClaimButton {
  background:${({ theme }) =>
    theme.atoms && theme.atoms.button && theme.atoms.button.primaryBgColor};
  color: ${({ theme }) => theme.atoms && theme.atoms.button && theme.atoms.button.primaryColor};
  border-radius: 1.875rem;

  float: left;
  position: relative;
  bottom: 0.6rem;

  width: 12.313rem;
  height: 2.5rem;

  font-size: 1rem;
  font-weight: 500;
  padding-right: 1.5rem;
  padding-left: 1.5rem;
}

.editDetailsButton{
 background:${({ theme }) =>
   theme.atoms && theme.atoms.button && theme.atoms.button.primaryGroupOutlineBgColor};
  color: ${({ theme }) =>
    theme.atoms && theme.atoms.button && theme.atoms.button.primaryGroupOutlineColor};
  border-radius: 1.875rem;

  float:left;
  position: relative;
  bottom: 0.6rem;

  width: 12.313rem;
  height: 2.5rem;

  font-size: 1rem;
  font-weight: 500;
  padding-right: 1.5rem;
  padding-left: 1.5rem;
}

.reportClaimButton:hover {
 background: ${({ theme }) =>
   theme.atoms && theme.atoms.button && theme.atoms.button.primaryGroupOutlineHoverBgColor};
  color: ${({ theme }) =>
    theme.atoms && theme.atoms.button && theme.atoms.button.primaryGroupOutlineHoverColor};
}


.editDetailsButton:hover {
 background: ${({ theme }) =>
   theme.atoms && theme.atoms.button && theme.atoms.button.primaryGroupOutlineHoverBgColor};
  color: ${({ theme }) =>
    theme.atoms && theme.atoms.button && theme.atoms.button.primaryGroupOutlineHoverColor};
}
`;
