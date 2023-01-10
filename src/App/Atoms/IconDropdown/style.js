//Theming for dropdown item
import { createGlobalStyle } from 'styled-components';
export const Styles = createGlobalStyle`
.header_user_icon{
  color : #ededed
}

.dropdown-item {
  color: ${({ theme }) =>
    theme.atoms && theme.atoms.iconDropdown && theme.atoms.iconDropdown.iconDropDownItemColor};
}

//Code for aligning the language icon in mobile version
.fa-globe {
    font-size: 1.5em;
}
.fa-bars {
    font-size: 1.5em;
}
.iconLink {
  cursor: pointer;
}
`;
