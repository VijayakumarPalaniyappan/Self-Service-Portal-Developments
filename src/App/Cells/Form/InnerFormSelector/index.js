import React from 'react';
import MultiSectionForm from './MultiSectionForm';
import SearchForm from '../FormSelector/SearchForm';
import MultipleMultiSectionForm  from'./MultipleMultiSectionForm';
function FormSelector(props) {
  const { contentData } = props;
  let { stepKeys, steps, formsList } = contentData || {};
  let { formType } = (props.content && props.content.layout) || {};
  if (props.innerForm) {
    let formName = props.contentData.stepKeys[props.currentStep];
    stepKeys = Object.keys(props.contentData.formsList[formName]);
    steps = props.contentData.steps[formName];
    formsList = props.contentData.formsList[formName];
  }

  switch (formType) {
    /* switch to select type of form to load */
    case 'multiSectionForm':
      return (
        <MultiSectionForm
          {...props}
          stepKeys={stepKeys}
          formsList={formsList}
          steps={steps}
        ></MultiSectionForm>
      );

      case 'multipleMultiSectionForm':
        return (
          <MultipleMultiSectionForm
            {...props}
            stepKeys={stepKeys}
            formsList={formsList}
            steps={steps}
          ></MultipleMultiSectionForm>
        );
    case 'searchForm':
      return (
        <SearchForm
          {...props}
          stepKeys={stepKeys}
          formsList={formsList}
          steps={steps}
          currentStep={0}
        >
          {' '}
        </SearchForm>
      );
    default:
      return null;
  }
}

export default FormSelector;
