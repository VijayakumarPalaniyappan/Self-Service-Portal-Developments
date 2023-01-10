
import { Route } from 'react-router-dom';

import ClientAddressChange from '../../../Layout/Client/AddressChange';
import ClientProfile from '../../../Layout/Client/ClientProfile';
import ClaimDeclaration from '../../../Layout/Client/ClaimDeclaration/index';
import ContractEndorsement from '../../../Layout/Client/ContractEndorsement/index';
import ClientContractDetails from '../../../Layout/Client/ClientContractDetails';
import ClientHomePage from '../../../Layout/Client/HomePage';

export default [
    { path:"/client/contractDetails" , component:ClientContractDetails },
    { path:"/client/home" , component:ClientHomePage} ,
    { path:"/client/profile" , component:ClientProfile} ,
    { path:"/client/addressChange" , component:ClientAddressChange },
    { path:"/client/claimDeclaration" , component:ClaimDeclaration },
    { path:"/client/contractEndorsement" , component:ContractEndorsement}


]
