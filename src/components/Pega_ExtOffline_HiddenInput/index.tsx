import {
  Input,
  withConfiguration
} from '@pega/cosmos-react-core';

import type { PConnFieldProps } from './PConnProps';
import './create-nonce';

import StyledPegaExtOfflineHiddenInputWrapper from './styles';

// interface for props
interface PegaExtOfflineHiddenInputProps extends PConnFieldProps {
  // If any, enter additional props that only exist on TextInput here
}

// props passed in combination of props from property panel (config.json) and run time props from Constellation
// any default values in config.pros should be set in defaultProps at bottom of this file
function PegaExtOfflineHiddenInput(props: PegaExtOfflineHiddenInputProps) {
  const { value, hideLabel = false } = props;

  return (
    <StyledPegaExtOfflineHiddenInputWrapper>
      <Input
        type='hidden'
        value={value}
        labelHidden={hideLabel}
      />
    </StyledPegaExtOfflineHiddenInputWrapper>
  );
};


export default withConfiguration(PegaExtOfflineHiddenInput);
