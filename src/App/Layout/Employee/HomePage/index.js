import React, { Suspense, useEffect, useState } from 'react';
import SectionHeader from '../../../Molecules/SectionHeader';
import { useSelector ,useDispatch } from 'react-redux';
 //import './styles.css';
// import { Styles } from './styles';

import { APIRequestAction } from '../../../../Store/Slices/Entities/response';
import PaymentView from '../../../Tissues/PaymentView/index';
import { onLoadAPI } from '../../../../Store/Slices/Entities/response';
import {reduxConstants} from '../../../../Common/Constants/index';
import { getConfiguredThemeDataFromDb } from '../../../../Store/Slices/Theme/index';
import { getSelectedThemeDataFromDb } from '../../../../Store/Slices/Theme/index';

const HomePage = (props) => {
  const dispatch = useDispatch();
  const { currentLanguage } = useSelector((storeState) => {
    return storeState.language;
  });

  let loggedUserEntity =
    useSelector((store) => eval(reduxConstants.GetLoggedUserLegalEntity.apiPath)) || {};
  let { onLoadResponseList } = useSelector((storeState) => storeState.entities.response);

  const [content, SetContent] = useState({});
  const [formData, SetFormData] = useState({});

  useEffect(() => {
    /* use effect to get Company Profile layout content dependent on language */
    let contentInfo = require(`./Content/${currentLanguage}.json`);
    if (contentInfo) SetContent(contentInfo);
  }, [currentLanguage, props.viewLayout]);

  // //Getting configured Theme
  // const clientId = useSelector(
  //   (storeState) => storeState?.auth?.loggedUserEntity?.data?._Result?.clientId?.internalClientId
  // );

  // //To get the theme data from middleware when selecting the theme, the selected theme is passed as argument
  // useEffect(() => {
  //   dispatch(getConfiguredThemeDataFromDb(clientId));
  // }, [clientId]);

  // //Get the current theme form the store
  // // const selectedTheme = useSelector((storeState) => storeState.theme.currentTheme['0'].selectedTheme);
  // const selectedTheme = useSelector((storeState) => storeState.theme.configuredTheme._Result);

  // //To get the theme data from middleware when selecting the theme, the selected theme is passed as argument
  // useEffect(() => {
  //   dispatch(getSelectedThemeDataFromDb(selectedTheme));
  // }, [selectedTheme]);

  const setData = async (contracts, claims, userEntity) => {
    let address = '';
    if (
      userEntity &&
      Array.isArray(userEntity.correspondences) &&
      Array.isArray(userEntity.personIdentityHistories)
    ) {
      if (userEntity.correspondences.length > 0 && userEntity.correspondences[0].address) {
        let zipCode = '';
        address = userEntity.correspondences[0].address.line1
          ? userEntity.correspondences[0].address.line1 + ', '
          : '';
        address += userEntity.correspondences[0].address.line2
          ? userEntity.correspondences[0].address.line2 + ', '
          : '';
        if (
          userEntity.correspondences[0].address &&
          userEntity.correspondences[0].address.zipCodeAndCity
        ) {
          address += userEntity.correspondences[0].address.zipCodeAndCity.city
            ? userEntity.correspondences[0].address.zipCodeAndCity.city + ', '
            : '';
          zipCode = userEntity.correspondences[0].address.zipCodeAndCity.zipCode
            ? userEntity.correspondences[0].address.zipCodeAndCity.zipCode
            : '';
        }
        address += userEntity.correspondences[0].address.district
          ? userEntity.correspondences[0].address.district + zipCode
          : zipCode
          ? zipCode + ', '
          : '';
        address += userEntity.correspondences[0].address.country
          ? userEntity.correspondences[0].address.country
          : '';
      }

      let userName = '';
      if (
        userEntity.personIdentityHistories.length > 0 &&
        userEntity.personIdentityHistories[0].personIdentity
      ) {
        userName = userEntity.personIdentityHistories[0].personIdentity.shortName;
        userName = userName ? userName + ' ' : '';
        userName += userEntity.personIdentityHistories[0].personIdentity.name;
      }

      let phone = currentLanguage == 'fr' ? 'Téléphone : ' : 'Phone: ';
      let email = currentLanguage == 'fr' ? 'Email : ' : 'Email: ';

      let data = {
        viewHeader: {
          name:
            currentLanguage == 'fr'
              ? 'Bienvenue, ' + userName + ' !'
              : 'Welcome, ' + userName + ' !',
        },
        tablesCard: {
          contracts: contracts ? contracts.contracts : [],
          claims: claims ? claims.claims : [],
        },
        viewContact: {
          name: userName,
          address: address,
          eMail:
            userEntity.correspondences.length > 0
              ? email + userEntity.correspondences[0].eMail
              : '',
          phone:
            userEntity.correspondences.length > 0
              ? phone + userEntity.correspondences[0].cellPhone
              : '',
        },
      };
      SetFormData(data);
    }
  };

  useEffect(() => {
    /* function to use Node mapper to form Company Profile formData */
    const Contracts = async () => {
      if (content.viewLayout && content.searchClaims && loggedUserEntity) {
        let buid = loggedUserEntity.clientId ? loggedUserEntity.clientId.buid : '';
        let contracts;
        if (onLoadResponseList && onLoadResponseList.contracts) {
          contracts = { contracts: onLoadResponseList.contracts || [] };
        } else {
          contracts = await dispatch(APIRequestAction({ buid }, content.viewLayout));
        }
        let claims = await dispatch(APIRequestAction({ buid }, content.searchClaims));
        dispatch(
          onLoadAPI({
            data: { contracts: contracts ? contracts.contracts : [] },
            isAPICallInProgress: false,
          })
        );
        setData(contracts, claims, loggedUserEntity);
      }
    };
    Contracts();
  }, [content]);

  return (
    <div>
      {/* <Styles /> */}
      <Suspense fallback={<div>Loading...</div>}>
        <div className="groupInfoWrapper">
          <PaymentView
            content={content}
            dispalyMode={true}
            cardBorder="panel-card-border"
            showTitle={true}
            formData={formData}
            {...props}
          />
        </div>
      </Suspense>
    </div>
  );
};

export default HomePage;
