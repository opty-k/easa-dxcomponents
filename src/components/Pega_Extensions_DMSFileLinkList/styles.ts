// individual style, comment out above, and uncomment here and add styles
import styled, { css } from 'styled-components';

export default styled.div(() => {
  return css`
    margin: 0px 0;
    display: inline-flex;
    align-items: center;
    flex-wrap: wrap;  
    justify-content: flex-start;
    align-content: flex-start;

    /* keep spacing via flex gap */
    column-gap: 8px;
    row-gap: 8px;

    /* IMPORTANT: prevent Cosmos " & + & { margin-inline-start: ... } " from indenting wrapped lines */
    & > * {
      margin-inline-start: 0 !important;
    }    
  `;
});



