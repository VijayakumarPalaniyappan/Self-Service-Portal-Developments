/*Theming for Table header and Table header color */
import { createGlobalStyle } from 'styled-components';
export const Styles = createGlobalStyle`
.atomTable {
  font-size: 0.8125rem;
  border-collapse: separate !important;
  border-spacing: 0;
}

.atomTable thead tr {
  background-color: ${({ theme }) =>
    theme.atoms && theme.atoms.table && theme.atoms.table.headerBgColor};  
}

.atomTable thead tr th {
  border-top: 0.0625rem solid #ccc;
  text-transform: uppercase;
  color: ${({ theme }) => theme.atoms && theme.atoms.table && theme.atoms.table.headerColor};
}

.atomTable td {
  border: none;
  border-bottom: 0.0625rem solid #ccc;
}

.atomTable tr td:first-child,
.atomTable tr th:first-child {
  border-left: 0.0625rem solid #ccc !important;
}

.atomTable tr td:last-child,
.atomTable tr th:last-child {
  border-right: 0.0625rem solid #ccc;
}

.atomTable tr th:first-child {
  border-top-left-radius: 0.25rem;
}

.atomTable tr th:last-child {
  border-top-right-radius: 0.25rem;
}

.atomTable tr:last-child td:last-child {
  border-bottom-right-radius: 0.25rem;
}

.atomTable tr:last-child td:first-child {
  border-bottom-left-radius: 0.25rem;
}

@media (max-width: 767px) {
  .table-mobile-border th,
  .table-mobile-border td {
    border-left: 0.0625rem solid #ccc !important;
    border-right: 0.0625rem solid #ccc !important;
  }
  .table-mobile-border td:last-child {
    border-bottom-left-radius: 0.25rem;
    border-bottom-right-radius: 0.25rem;
  }
  .table-mobile-border th {
    border-top-left-radius: 0.25rem;
    border-top-right-radius: 0.25rem;
  }
}

@media (max-width: 992px) {
  .table-tablet-th-border-left {
    border-top-left-radius: 0.25rem;
    border-left: 0.0625rem solid #ccc !important;
  }
  .table-tablet-th-border-right {
    border-top-right-radius: 0.25rem;
    border-right: 0.0625rem solid #ccc !important;
  }
  .table-tablet-td-border-left {
    border-bottom-left-radius: 0.25rem;
    border-left: 0.0625rem solid #ccc !important;
  }
  .table-tablet-td-border-right {
    border-bottom-right-radius: 0.25rem;
    border-right: 0.0625rem solid #ccc !important;
  }
}

.header-no-wrap {
  white-space: nowrap;
}

.table-data-no-wrap {
  white-space: nowrap;
}

.colHeader:hover {
  background-color: ${({ theme }) =>
    theme.atoms && theme.atoms.table && theme.atoms.table.headerHover}; 
  cursor: pointer;
}

.scrollbar {
  overflow-x: auto;
}

.scrollbar::-webkit-scrollbar {
  height: 7px;
}

.scrollbar::-webkit-scrollbar-thumb {
  border-radius: 5px;
  background: #ebebeb;
}



.atomCoverageTable  {
  border-color: #DADADA;
}

.atomCoverageTable td:last-child {
  border-bottom-right-radius: 0.25rem;
  font-family: NotoSansSemiBold;
  font-size: 0.875rem;
  text-align: right;
  border-color: #DADADA;
}
.atomCoverageTableRadio  {
  border-bottom-right-radius: 0.25rem;
  font-family: NotoSansRegular;
  font-size: 0.875rem;
  text-align: center;
  background-color: #F4F4F4;
  border-color: #DADADA;
}
.coverage-data  {
  background-color: #F9F9F9;
  border-color: #DADADA;
}

.tableExpandImg{
  margin: 10px;
}

.linkBtn{
  background-color: #F9F9F9;
  border:none;
  font-size:14px;
  color: #002C77 !important;
}

.linkBtn:hover{
  background-color: #F9F9F9;
  color: #2C6EF2 !important;
  text-decoration: none;
}
`;
