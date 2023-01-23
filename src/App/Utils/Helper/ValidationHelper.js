




export const getKeyValuePairs = (elements) => {
    /* function to get keyValuePairs forom elements */
    let nameValuePairs = {};
    let nameValidationPairs = {};
    for (let elementRows in elements) {
      for (let elementCols in elements[elementRows]) {
        const element = elements[elementRows][elementCols];
        const { name, value, validations } = element;
        nameValuePairs = { ...nameValuePairs, [name]: value ? value : '' };
        nameValidationPairs = { ...nameValidationPairs, [name]: validations };
      }
    }
    return { nameValuePairs, nameValidationPairs };
  };
//To determine linear or nonlinear
  export const getValues = (linearValue) => {
    let linear;
    if (linearValue == 'Linear') {
      linear = true;
    } else if (linearValue == 'Non-Linear') {
      linear = false;
    }
    return  linear ;
  };