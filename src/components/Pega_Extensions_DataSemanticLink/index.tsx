import {
  withConfiguration,
  Button
} from '@pega/cosmos-react-core';

import type { PConnFieldProps } from './PConnProps';
import './create-nonce';

import StyledPegaExtensionsDataSemanticLinkWrapper from './styles';

// interface for props
interface PegaExtensionsDataSemanticLinkProps extends PConnFieldProps {
  // If any, enter additional props that only exist on TextInput here
}

// props passed in combination of props from property panel (config.json) and run time props from Constellation
// any default values in config.pros should be set in defaultProps at bottom of this file
function PegaExtensionsDataSemanticLink(props: PegaExtensionsDataSemanticLinkProps) {
  const { getPConnect, value, label, dataViewName, dataKeyProperty, displayValue, displayLabel, displayVariant, disabled, tooltip } = props;

  function handleClick() {	
	const semanticUrlUtils = PCore.getSemanticUrlUtils();
	const routeKey = semanticUrlUtils.getActions().ACTION_SHOWDATA;
	const payload = { dataViewName };
	const dataKeyPropertyFinal = dataKeyProperty || "pyGUID";
	// console.log("dataKeyPropertyFinal: "); console.log(dataKeyPropertyFinal);
	const params = {[dataKeyPropertyFinal]: value};
	const resolvedURL = semanticUrlUtils.getResolvedSemanticURL(routeKey, payload, params);
	// console.log("Semantic link: ", resolvedURL);
		
	if (displayVariant === 'sameWindow') 
	{
		window.open(resolvedURL, "_self");
	}
	else if (displayVariant === 'newTab') 
	{
		window.open(resolvedURL, "_blank");
	}
	else if (displayVariant === 'preview')
	{	
		// object passed 'as any' due to API misconfiguration (see INC-C32590), to be fixed in '25	
		getPConnect().getActionsApi().showDataPreview(dataViewName, {[dataKeyPropertyFinal] : value} as any);
	}
  }

  function displayString() {
	if (displayLabel && displayValue)
	{
	   return `${displayLabel} ${displayValue}`;
	}
	else if (displayLabel)
	{
	  return displayLabel;
	}
	else if (displayValue)
	{
	  return displayValue;
	}
	else
	{
	  return label || "Lorem ipsum ...";
	}
  }
  
  if (value == null) return null;	
  return (
    <StyledPegaExtensionsDataSemanticLinkWrapper>
      <Button
			label={tooltip}
			variant='link'
			compact={false}
			disabled={disabled}
			onClick={handleClick}
		>
			{displayString()}
		</Button>
    </StyledPegaExtensionsDataSemanticLinkWrapper>
  );
};
 
export default withConfiguration(PegaExtensionsDataSemanticLink);
