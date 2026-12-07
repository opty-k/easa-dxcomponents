import {
  withConfiguration,
  Button
} from '@pega/cosmos-react-core';

import type { PConnFieldProps } from './PConnProps';
import './create-nonce';

import StyledPegaExtensionsDmsFileLinkListWrapper from './styles';
import { useState } from 'react';

// interface for props
interface PegaExtensionsDmsFileLinkListProps extends PConnFieldProps {
  // If any, enter additional props that only exist on TextInput here
}


// props passed in combination of props from property panel (config.json) and run time props from Constellation
// any default values in config.pros should be set in defaultProps at bottom of this file
function PegaExtensionsDmsFileLinkList(props: PegaExtensionsDmsFileLinkListProps) {
  const { value, label, stripTimestampInFileName, tooltip } = props;  
  const [errorMessage, setErrorMessage] = useState(false);

  const valueList = (value != null) ? value.split(';') : [];
  const valueListLength = (valueList != null) ? valueList.length : 0;
  const [downloading, setDownloading] = useState<boolean[]>(Array(valueListLength).fill(false));  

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

	
	function setDownloadingFlag(index: number, val: boolean) 
	{
    	setDownloading(prev =>
      		prev.map((iValue, i) =>
        		i === index ? val : iValue
      		)
    	);
  	}

	function handleClick(i: number) {
		const dataViewName = "D_DMSFile";
		const parameters = {
			FilePath: valueList[i]
		};
		const context = "app/primary_1";
		const options = {
			invalidateCache: true,
		};
		setDownloadingFlag(i, true);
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
			setDownloadingFlag(i, false);
		}).catch((error: any) => {
			setDownloadingFlag(i, false);
			setErrorMessage(error);			
			
			console.log("Download attempt FAILED: ", error);
			console.log("Download attempt FAILED: ", errorMessage);
		});  
	}	
		
  function displayString(i: number) {
	  let fileName = valueList[i].split('/').pop();
	  if (fileName && stripTimestampInFileName)
	  {
		  fileName = fileName.replace(/^\d{14}-/, ""); // YYYYMMddHHmmss timestamp
	  }
	  return fileName || label || "Download";
  }
	
  if (value == null) return null;	
  const buttonList = valueList.map((link: string, i: number) => 
			<Button
				label={tooltip}
				variant='link'
				compact={false}
				onClick={() => handleClick(i)}
			>
				{downloading[i] ? "Downloading..." : displayString(i)}
			</Button>		
  );
  return (
		<StyledPegaExtensionsDmsFileLinkListWrapper>
			{buttonList}
		</StyledPegaExtensionsDmsFileLinkListWrapper>
  );
};

export default withConfiguration(PegaExtensionsDmsFileLinkList);
