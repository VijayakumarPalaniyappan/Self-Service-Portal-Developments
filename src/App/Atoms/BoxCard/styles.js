/*Changed  font-size: 18px; from 32px in .date-card-element-content because the font was big when applying <Styles /> */
//Theming for boxcard
import { createGlobalStyle } from 'styled-components';
export const Styles = createGlobalStyle`
.date-card-element-label {
  font-family: Roboto;
  font-size: 14px;
  font-weight: normal;
  font-stretch: normal;
  font-style: normal;
  line-height: 1.57;
  letter-spacing: normal;
  text-align: left;
  color: #ffffff;
}

.date-card-element-content {
  font-family: Roboto;
  font-size: 18px;
  font-weight: normal;
  font-stretch: normal;
  font-style: normal;
  line-height: 1.22;
  letter-spacing: normal;
  text-align: left;
  color: #ffffff;
}

@media (max-width: 992px) {
  .date-card-element-content {
    font-size: 18px;
    font-weight: 500;
  }
}

.boxcard-border-flex {
  flex-basis: 57%;
  border-radius: 6px;
  background-color:  ${({ theme }) =>
    theme.atoms && theme.atoms.boxcard && theme.atoms.boxcard.boxcardBgColor};
}

.boxcard-border-flex-radiant {
  border-radius: 6px;
  background-image: linear-gradient(to bottom, ${({ theme }) =>
    theme.atoms && theme.atoms.boxcard && theme.atoms.boxcard.linearGradientTopColor}, ${({
  theme,
}) => theme.atoms && theme.atoms.boxcard && theme.atoms.boxcard.linearGradientBottomColor});
}

.boxcard-border-invoice {
  border-radius: 6px;
  background-color:  ${({ theme }) =>
    theme.atoms && theme.atoms.boxcard && theme.atoms.boxcard.boxcardBgColor};
}
`;
