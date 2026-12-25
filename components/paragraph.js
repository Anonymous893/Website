import styled from '@emotion/styled'

const Paragraph = styled.p`
  text-align: left;
  line-height: 1.65;
  margin-bottom: 1em;
  overflow-wrap: anywhere;

  @media (min-width: 48em) {
    text-align: justify;
    text-indent: 1em;
    hyphens: auto;
  }

  &:last-of-type {
    margin-bottom: 0;
  }
`
export default Paragraph