import { createGlobalStyle } from 'styled-components';
export const Styles = createGlobalStyle`

.loginView .loginViewButton {
  background-color: #006ec4 !important;
  color: #fff;
}

.loginView input {
  display: block;
  color: #333 !important;
  border: 1px solid #ccc;
  border-radius: 0.25rem;
}

.loginView .link {
  color: #0077c0;
}

.loginView .loginHeader {
  font-weight: bold;
  font-size: 2.5rem;
  color: red;
}

.loginView .loginSubheader {
  color: #333;
  font-size: 1rem;
}

.Invoice-Number {
  font-family: Roboto;
  font-size: 24px;
  font-weight: 500;
  font-stretch: normal;
  font-style: normal;
  line-height: 0.92;
  letter-spacing: normal;
  text-align: left;
  color: #333333;
}

.contract-card-border {
  border-radius: 5px;
  border: solid 1px #e5e5e5;
  background-color: #ffffff;
}
.card-scroll {
  width: 97%;
  height: 500px;
  overflow: auto;
}
.disbursement-card-border {
  border-radius: 5px;
  border: solid 1px #e5e5e5;
  background-color: #ededed;
}

ul,
#myUL {
  list-style-type: none;
}

#myUL {
  margin: 0;
  padding: 0;
}
`