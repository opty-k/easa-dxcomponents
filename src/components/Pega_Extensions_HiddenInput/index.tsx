import {
  Input,
  EmailDisplay,
  PhoneDisplay,
  URLDisplay,
  withConfiguration
} from '@pega/cosmos-react-core';

import type { PConnFieldProps } from './PConnProps';
import './create-nonce';

import StyledPegaExtensionsHiddenInputWrapper from './styles';

// interface for props
interface PegaExtensionsHiddenInputProps extends PConnFieldProps {
  // If any, enter additional props that only exist on TextInput here
}

export const formatExists = (formatterVal: string) => {
  const formatterValues = [
    'TextInput',
    'WorkStatus',
    'RichText',
    'Email',
    'Phone',
    'URL',
    'Operator'
  ];
  let isformatter = false;
  if (formatterValues.includes(formatterVal)) {
    isformatter = true;
  }
  return isformatter;
};

export const textFormatter = (formatter: string, value: string) => {
  let displayComponent: any = null;
  switch (formatter) {
    case 'TextInput': {
      displayComponent = value;
      break;
    }
    case 'Email': {
      displayComponent = <EmailDisplay value={value} displayText={value} variant='link' />;
      break;
    }
    case 'Phone': {
      displayComponent = <PhoneDisplay value={value} variant='link' />;
      break;
    }
    case 'URL': {
      displayComponent = (
        <URLDisplay target='_blank' value={value} displayText={value} variant='link' />
      );
      break;
    }
    // no default
  }
  return displayComponent;
};

// props passed in combination of props from property panel (config.json) and run time props from Constellation
// any default values in config.pros should be set in defaultProps at bottom of this file
function PegaExtensionsHiddenInput(props: PegaExtensionsHiddenInputProps) {
  const { value, hideLabel = false } = props;

  return (
    <StyledPegaExtensionsHiddenInputWrapper>
      <Input
        type='hidden'
        value={value}
        labelHidden={hideLabel}
      />
    </StyledPegaExtensionsHiddenInputWrapper>
  );
};


export default withConfiguration(PegaExtensionsHiddenInput);
