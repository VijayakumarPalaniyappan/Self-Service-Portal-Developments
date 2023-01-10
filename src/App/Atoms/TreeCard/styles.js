import { createGlobalStyle } from 'styled-components';
export const Styles = createGlobalStyle`
.list-row{
  float: left;
  padding: 0px;
}

.list-border{
  float: left;
  border: solid 1px #e5e5e5;
} 

.padding-zero{
  padding: 0px;
} 

.padding-b40{
  padding: 0px 0px 40px 0px;
}

.padding-left{
  padding: 0px 0px 0px 10 px;
}

.margin-top-bottom{
  margin: 10px 0px 10px 0px;
}

.font-block {
  color: #000000;
}

.font-gray{
  color: #999999;
}

.font-bold{
  font-weight: bold;
}

.padding-right-40{
  padding: 15px 15px 15px 40px;
}

.prod-text-14{
  float: left;
  font-family: Roboto;
  font-size: 14px;
  text-align: left;
  color: #333333;
  padding: 15px;
}

.lst-text-14{
  float: left;
  font-family: Roboto;
  font-size: 14px;
  text-align: left;
  color: #333333;
  padding: 10px 10px 18px 10px ;
}

.prod-text-att{
  float: left;
  font-family: Roboto;
  font-size: 12px;
  text-align: left;
  color: #333333;
  padding: 10px 0px 10px 10px;
}

.prod-sub-header-single-container{
  background-color: #ffffff;
  margin: 10px 0px 10px 35px;
}

.prod-header-single-container{
  float: left;
  border: solid 1px #e5e5e5;
  background-color: #f8f8f9;
  font-family: Roboto;
  font-size: 16px;
  font-weight: 500;
  text-align: left;
  color: #333333;
  padding-top: 10px;
  padding-bottom: 10px;
}

.table-border{
  float: left;
  padding: 0px;
  margin: 0px 0px 10px 50px;
}

.table-plain-border{
  float: left;
  padding: 0px;
  margin: 0px 0px 10px 50px;
  border: solid 1px #e1e1e1;
}

.table-header{
  font-weight: 500;
  text-align: right;
  padding: 10px;
  border: solid 1px #e1e1e1;
  background-color: #f9f9f9;
}

.table-plain-header{
  font-weight: 500;
  text-align: left;
  padding: 10px;
  background-color: #f9f9f9;
}

.table-header-line{
  font-weight: 500;
  text-align: right;
  border-left:solid 1px #e1e1e1;
  border-right:solid 1px #e1e1e1;
  height: 10px;
  background-color: #f9f9f9;
}

.table-item{
  padding: 10px;
  border: solid 1px #e1e1e1;
}

.table-plain-item{
  text-align: left;
  padding: 10px;
}

.table-item-line{
  border-left:solid 1px #e1e1e1;
  border-right:solid 1px #e1e1e1;
  height: 10px;
}

.table-item-bold{
  font-weight: 500;
  padding: 10px;
  border: solid 1px #e1e1e1;
}

.text-center-align{
  text-align: center;
}

.prod-card-header{
  float: left;
  font-family: Roboto;
  font-size: 18px;
  font-weight: 500;
  text-align: left;
  color: #040404;
  padding: 10px;
}

.prod-card-item{
  border: solid 1px #e5e5e5;
  background-color: #ffffff;
  margin-bottom: 20px;
  padding: 0px;
}

.prod-header-container{
  border: solid 1px #e5e5e5;
  background-color: #f8f8f9;
  padding: 15px;
}

.treeBodyLayout {
  border: solid 1px #e5e5e5;
  background-color:  ${({ theme }) =>
    theme.atoms && theme.atoms.treeCard && theme.atoms.treeCard.treeCardBgColor}; 
  padding: 20px;
}

.treeSubLayout {
  border: solid 1px #e5e5e5;
  background-color:  #fcfcfc;
  padding: 20px;
}

.billing-card-item{
  border: solid 1px #e5e5e5;
  background-color: #ffffff;
  padding: 40px;
  margin-bottom: 20px;
}

.header-plain-container{
  border: solid 1px #e5e5e5;
  background-color: #ffffff;
  padding: 0px;
}

.treeSectionLayout{
  border: solid 1px #e5e5e5;
  background-color: ${({ theme }) =>
    theme.atoms && theme.atoms.treeCard && theme.atoms.treeCard.treeCardBgColor};;
}

.header-container{
  border: solid 1px #e5e5e5;
  background-color: #f8f8f9;
  margin-bottom: 20px;
  margin-top: 10px;
}

.sub-header-single-container{
  margin: 10px 45px 0px 30px;
}

.loan-header-single-container{
  margin: 10px 45px 0px 0px;
}

.text-14{
  float: left;
  font-family: Roboto;
  font-size: 14px;
  text-align: left;
  color: #666666;
  padding: 10px;
}

.text-14b{
  float: left;
  font-family: Roboto;
  font-weight:500;
  font-size: 14px;
  text-align: left;
  padding: 10px;
}

.text-th{
  float: left;
  font-family: Roboto;
  font-size: 13px;
  text-align:right;
  color: #666666;
  padding: 10px;
}

.list-item{
  font-weight: 500;
  padding: 10px 0px 10px 10px;
}

.arrow-header-text{
  color: #666666;
  padding-top: 10px;
  margin-left: -45px;
  margin-right: 45px;
}
.arrow-list-item{
  font-weight: 500;
  color: #333333;
  padding: 10px 0px 10px 10px;
  margin-left: -45px;
  margin-right: 45px;
}

.text-16{
  float: left;
  font-family: Roboto;
  font-size: 16px;
  font-weight: 500;
  text-align: left;
  color: #333333;
  padding-bottom: 10px;
}

.header-single-container{
  border: solid 1px #e5e5e5;
  background-color: #f8f8f9;
  padding-bottom: 10px;
  padding-top: 10px;
}

.sub-header-plain-container{
  background-color: #ffffff;
  margin: 10px 45px 20px 45px;
}

.caret {
  cursor: pointer;
  -webkit-user-select: none; /* Safari 3.1+ */
  -moz-user-select: none; /* Firefox 2+ */
  -ms-user-select: none; /* IE 10+ */
  user-select: none;
}

.caret::before {
  cursor: pointer;
  content: '\25B6';
  display: inline-block;
  margin-right: 6px;
  margin-top: 4px;
  font-family: FontAwesome5Pro;
  font-size: 20px;
  font-weight: 300;
  font-stretch: normal;
  font-style: normal;
  line-height: 0.65;
  letter-spacing: normal;
  text-align: left;
  color: #1a88e2;
}

.caret-down::before {
  -ms-transform: rotate(90deg);
  -webkit-transform: rotate(90deg);
  transform: rotate(90deg);
}



.sub-box-container{
  padding:17px
}
`;
