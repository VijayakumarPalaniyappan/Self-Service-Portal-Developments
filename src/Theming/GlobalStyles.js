import { createGlobalStyle } from 'styled-components';
import styled from 'styled-components';
//Providing the theme as props which contain the data for theming to apply themes on
// Header,footer,Navigation bar and backgound color
export const GlobalStyles = createGlobalStyle`

.groupInfoWrapper {
  background-color: ${({ theme }) =>
    theme.components && theme.components.app && theme.components.app.backgroundColor};
}

.header {
  background: ${({ theme }) =>
    theme.components && theme.components.header && theme.components.header.backgroundColor}; 
}

.loginView .loginHeader {
   color: ${({ theme }) =>
     theme.components && theme.components.header && theme.components.header.headerFontColor}; 

}

.navbarContainer .navbar {
  background-color: ${({ theme }) =>
    theme.components &&
    theme.components.navigationBar &&
    theme.components.navigationBar.backgroundColor};
}

.footer .links {
  background-color: ${({ theme }) =>
    theme.components && theme.components.footer && theme.components.footer.backgroundColor};
}

.footer .copyright {
  background-color: ${({ theme }) =>
    theme.components &&
    theme.components.footer &&
    theme.components.footer.copyrightBackgroundColor};
}

.panel {
  background-color:${({ theme }) =>
    theme.molecules && theme.molecules.panel && theme.molecules.panel.panelBgColor};
}

.bs-vertical-wizard {
  background-color: ${({ theme }) =>
    theme.cells && theme.cells.stepperNavigation && theme.cells.stepperNavigation.backgroundColor}; 
}

.member-container .modal-content {
    background:  ${({ theme }) =>
      theme.molecules &&
      theme.molecules.modal &&
      theme.molecules.modal.modalContentbackgroundColor};
}

.member-container .modal-header {
  background:  ${({ theme }) =>
    theme.molecules && theme.molecules.modal && theme.molecules.modal.modalHeaderbackgroundColor}; 
}

.sectionHeader {
  background-color: ${({ theme }) =>
    theme.molecules &&
    theme.molecules.sectionHeader &&
    theme.molecules.sectionHeader.backgroundColor}; 
}

.boxcard-border-flex {
   background-color: ${({ theme }) =>
     theme.atoms && theme.atoms.boxcard && theme.atoms.boxcard.backgroundColor};
}

.boxcard-border-invoice {
  background-color:  ${({ theme }) =>
    theme.atoms && theme.atoms.boxcard && theme.atoms.boxcard.backgroundColor};
}
`;

