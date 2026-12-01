
/* eslint-disable react/jsx-no-useless-fragment */
import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';

import { stateProps, configProps } from './mock';

import PegaExtOfflineHiddenInput from './index';

const meta: Meta<typeof PegaExtOfflineHiddenInput> = {
  title: 'PegaExtOfflineHiddenInput',
  component: PegaExtOfflineHiddenInput,
  excludeStories: /.*Data$/
};

export default meta;
type Story = StoryObj<typeof PegaExtOfflineHiddenInput>;

export const BasePegaExtOfflineHiddenInput: Story = (args: any) => {

  const [value, setValue] = useState(configProps.value);

  const props = {
    value,
    hasSuggestions: configProps.hasSuggestions,

    getPConnect: () => {
      return {
        getStateProps: () => {
          return stateProps;
        },
        getActionsApi: () => {
          return {
            updateFieldValue: (propName: string, theValue: any) => {
              setValue(theValue);
            },
            triggerFieldChange: () => {/* nothing */}
          };
        },
        ignoreSuggestion: () => {/* nothing */},
        acceptSuggestion: () => {/* nothing */},
        setInheritedProps: () => {/* nothing */},
        resolveConfigProps: () => {/* nothing */}
      };
    }
  };

  return (
    <>
      <PegaExtOfflineHiddenInput {...props} {...args} />
    </>
  );
};

BasePegaExtOfflineHiddenInput.args = {
  validatemessage: configProps.validatemessage
};
