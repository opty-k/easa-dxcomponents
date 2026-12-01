import {
  withConfiguration,
  Button
} from '@pega/cosmos-react-core';

import type { PConnFieldProps } from './PConnProps';
import './create-nonce';

import StyledPegaExtOfflineNodeCopyLinkWrapper from './styles';

// interface for props
interface PegaExtOfflineNodeCopyLinkProps extends PConnFieldProps {
  // If any, enter additional props that only exist on TextInput here
}

// props passed in combination of props from property panel (config.json) and run time props from Constellation
// any default values in config.pros should be set in defaultProps at bottom of this file
function PegaExtOfflineNodeCopyLink(props: PegaExtOfflineNodeCopyLinkProps) {
  const { getPConnect, value, label, displayLabel, tooltip, debug } = props;  

  function handleClick() 
  {
	const pConn = getPConnect();
	const pageReference = pConn.getPageReference();         // e.g. caseInfo.content.Checklist[0].CoveredParagraphs[1]
	const match = pageReference.match(/\[(\d+)\]$/);
	const pageIndex = match ? Number(match[1]) : undefined; // e.g. 1
	const i = pageReference.lastIndexOf('[');
	const listReference = pageReference.substring(0, i);    // e.g. caseInfo.content.Checklist[0].CoveredParagraphs
	const j = listReference.lastIndexOf('.');
	const listReferenceRel = listReference.substring(j);    // e.g. .CoveredParagraphs	
	const k = pageReference.lastIndexOf('.');
	const parentReference = pageReference.substring(0, k);  // e.g. caseInfo.content.Checklist[0]	

	if (debug === 'on')
	{		
		console.log('pageReference: ', pageReference);	
		console.log('Copy into (0-based): (',parentReference,')(',listReferenceRel,')(',(pageIndex + 1),')');
		console.log('Copy: ', value);
	}
	pConn.setReferenceList(listReferenceRel);
	pConn.getListActions().insert(JSON.parse(value), pageIndex + 1, parentReference, { skipStateUpdate: false });
  }

  function displayString() {
	if (displayLabel)
	{
	  return displayLabel;
	}
	else
	{
	  return label || "Lorem ipsum ...";
	}
  }

  return (
    <StyledPegaExtOfflineNodeCopyLinkWrapper>
      <Button
			label={tooltip}
			variant='link'
			compact={false}
			onClick={handleClick}
		>
			{displayString()}
		</Button>
    </StyledPegaExtOfflineNodeCopyLinkWrapper>
  );
};

export default withConfiguration(PegaExtOfflineNodeCopyLink);
