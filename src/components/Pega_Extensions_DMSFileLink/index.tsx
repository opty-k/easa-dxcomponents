import {
  withConfiguration,
  Button
} from '@pega/cosmos-react-core';

import type { PConnFieldProps } from './PConnProps';
import './create-nonce';

import StyledPegaExtensionsDmsFileLinkWrapper from './styles';
import { useState } from 'react';

// interface for props
interface PegaExtensionsDmsFileLinkProps extends PConnFieldProps {
  // If any, enter additional props that only exist on TextInput here
}


// props passed in combination of props from property panel (config.json) and run time props from Constellation
// any default values in config.pros should be set in defaultProps at bottom of this file
function PegaExtensionsDmsFileLink(props: PegaExtensionsDmsFileLinkProps) {
  const { value, label, stripTimestampInFileName, tooltip } = props;  
  const [downloading, setDownloading] = useState(false);
  const [errorMessage, setErrorMessage] = useState(false);

  function downloadBase64File(base64Data: string, fileName: string, mimeType: string) {
  		// Convert Base64 to a Blob
  		const byteCharacters = atob(base64Data);
  		const byteNumbers = new Array(byteCharacters.length);
  		for (let i = 0; i < byteCharacters.length; i+=1) {
    		byteNumbers[i] = byteCharacters.charCodeAt(i);
  		}
  		const byteArray = new Uint8Array(byteNumbers);
  		const blob = new Blob([byteArray], { type: mimeType });

  		// Create a temporary link element
  		const link = document.createElement("a");
  		link.href = URL.createObjectURL(blob);
  		link.download = fileName;
  		document.body.appendChild(link);
  		link.click();

  		// Cleanup
  		document.body.removeChild(link);
  		URL.revokeObjectURL(link.href);
	}

	function handleClick() {
		const dataViewName = "D_DMSFile";
		const parameters = {
			FilePath: value
		};
		const context = "app/primary_1";
		const options = {
			invalidateCache: true,
		};
		setDownloading(true);
		PCore.getDataPageUtils().getPageDataAsync(dataViewName, context, parameters, options).then((response: any) => {
			const err = response?.pyErrorMessage;
			if (!err)
			{							
				let fileName = response?.FileName;
				if (fileName && stripTimestampInFileName)
				{
					fileName = fileName.replace(/^\d{14}-/, ""); // YYYYMMddHHmmss timestamp 
				}
				const mimeType = response?.MimeType;
				const content = response?.Content;	
				downloadBase64File(content, fileName, mimeType);				
			}
			else
			{
				setErrorMessage(err);
			}
			setDownloading(false);
		}).catch((error: any) => {
			setDownloading(false);
			setErrorMessage(error);			
			
			console.log("Download attempt FAILED: ", error);
			console.log("Download attempt FAILED: ", errorMessage);
		});  
	}	
		
  function displayString() {
	  let fileName = value.split('/').pop();
	  if (fileName && stripTimestampInFileName)
	  {
		  fileName = fileName.replace(/^\d{14}-/, ""); // YYYYMMddHHmmss timestamp
	  }
	  return fileName || label || "Download";
  }
	
  if (value == null) return null;	
  return (
    <StyledPegaExtensionsDmsFileLinkWrapper>
		<Button
			label={tooltip}
			variant='link'
			compact={false}
			onClick={handleClick}
		>
			{downloading ? "Downloading..." : displayString()}
		</Button>		
    </StyledPegaExtensionsDmsFileLinkWrapper>
  );
};

export default withConfiguration(PegaExtensionsDmsFileLink);
