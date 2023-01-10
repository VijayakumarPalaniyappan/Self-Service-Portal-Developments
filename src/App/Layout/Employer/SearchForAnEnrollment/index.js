import React, { Suspense, useEffect, useState } from 'react';
import { useSelector,useDispatch } from 'react-redux';
import SectionHeader from '../../../Molecules/SectionHeader';
import FormGenerator from '../../../Cells/Form/FormGenerator';
import { APIRequestAction } from '../../../../Store/Slices/Entities/response';
import Modal from '../../../Molecules/Modal';
import './styles.css';
import {reduxConstants} from '../../../../Common/Constants/index';

const SearchForAnEnrollment = (props) => {
  
  const dispatch = useDispatch();
  const { currentLanguage } = useSelector((storeState) => storeState.language);
  const [content, SetContent] = useState({});
  //const [divisionOptions, SetDivisionOptions] = useState({});
  const [participations, SetParticipations] = useState([]);
  let loggedUserEntity = useSelector((store) => eval(reduxConstants.GetLoggedUserLegalEntity.apiPath)) || {};

  useEffect(() => {
    SetContent(() => require(`./Content/${currentLanguage}.json`));
  }, [currentLanguage]);

  useEffect(() => {
    const getParticipations = async () => {
      if (Object.keys(loggedUserEntity).length > 0 && content.layout && content.layout.actionCall ) {
      let data = await dispatch(APIRequestAction({loggedUserEntity},content.layout.actionCall.search));
      if( data && data['Result']) SetParticipations(data._Result);
      }
    };
    getParticipations();
  }, [loggedUserEntity, content.layout]);

  let elements = generateParticipations(participations);

  function generateParticipations(participations) {
    let elements = [];
    if (!participations || participations.length === 0) {
      return elements;
    }
    let list = participations;
    list.sort((productA, productB) => (productA.product > productB.product ? 1 : -1));

    for (let i = 0; i < list.length; i++) {
      let data1 = list[i];
      let data2 = null;
      if (i + 1 < list.length && list[i].product === list[i + 1].product) {
        data2 = list[i + 1];
        i++;
      }

      elements.push(generateProduct(data1));
      elements.push(generateCoverage(data1, data2));
      elements.push(
        generateRow(data1, data2, 'Required Participation', '#3986b3', 'requiredParticipation')
      );
      elements.push(
        generateRow(data1, data2, 'Current Participation', '#914e8a', 'currentParticipation')
      );
      elements.push(
        generateRow(data1, data2, 'Initial Participation', '#2da29d', 'initialParticipation')
      );
      elements.push(generateResults(data1, data2));
    }

    return elements;
  }

  function generateProduct(data) {
    let product = [
      {
        type: 'readOnly',
        placement: 'col-md-12',
        containerClassName: 'productContainer',
        contentClassName: 'productContent',
        value: data.product.substr(data.product.indexOf(' ') + 1),
      },
    ];

    return product;
  }

  function generateCoverage(data1, data2) {
    let coverage = [
      {
        type: 'readOnly',
        placement: 'offset-4 col-md-4',
        containerClassName: 'coverageContainer',
        contentClassName: 'coverageContent',
        value: data1.coverage,
      },
    ];

    if (data2) {
      coverage.push({
        type: 'readOnly',
        placement: 'col-md-4',
        containerClassName: 'coverageContainer',
        contentClassName: 'coverageContent',
        value: data2.coverage,
      });
    }

    return coverage;
  }

  function generateRow(data1, data2, rowTitle, bgColor, attribute) {
    let row = [
      {
        name: 'dot',
        type: 'image',
        placement: 'col-md-1 dotPlacement',
        className: 'participationDot',
        style: { background: bgColor },
        filename: 'transparent circle.png',
      },
      {
        type: 'readOnly',
        placement: 'col-md-3',
        contentClassName: 'rowTitleContent',
        value: rowTitle,
      },

      {
        name: 'progressBar',
        type: 'progressBar',
        placement: 'col-md-4',
        percentage: data1[attribute],
        bgColor: bgColor,
      },
    ];

    if (data2) {
      row.push({
        name: 'progressBar',
        type: 'progressBar',
        placement: 'col-md-4',
        percentage: data2[attribute],
        bgColor: bgColor,
      });
    }

    return row;
  }

  function generateResults(data1, data2) {
    let results = [
      {
        type: 'tile',
        placement: 'offset-4 col-md-4',
        className: data1.participationStatus,
        value: data1.participationStatus,
      },
    ];

    if (data2) {
      results.push({
        type: 'tile',
        placement: 'col-md-4',
        className: data2.participationStatus,
        value: data2.participationStatus,
      });
    }

    return results;
  }

  const breadcrumbs = [{ to: '', text: 'Enrollment' }];

  return (
    <div>
      <SectionHeader
        title="Search for an Enrollment"
        breadcrumbs={breadcrumbs}
        current="Search for an Enrollment"
        leftcolumnclass="col-sm-12 col-lg-6"
        rightColumnClass="col-sm-12 col-lg-6"
        secionElements = {content.layout && content.layout.sectionHeader && content.layout.sectionHeader.elements || []}
      ></SectionHeader>

      <Modal
        modalTitle={content && content.modalConfig && content.modalConfig.modalTitle}
        modalId={content && content.modalConfig && content.modalConfig.modalId}
        modalDialog={content && content.modalConfig && content.modalConfig.modalDialog}
        modalBody={content && content.modalConfig && content.modalConfig.modalBody}
        footerElements={content && content.modalConfig && content.modalConfig.footerElements}
        elements={elements}
      />

      <Suspense fallback={<div>Loading...</div>}>
        <div className="searchEmployeeWrapper">
          <FormGenerator content={content} divisionOptions={{}} {...props} />
        </div>
      </Suspense>
    </div>
  );
};

export default SearchForAnEnrollment;
