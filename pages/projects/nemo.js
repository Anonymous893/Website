import {
  Container,
  Badge,
  List,
  ListItem,
  Stack,
  Heading
} from '@chakra-ui/react'
import Layout from '../../components/layouts/article'
import { Title, Meta, PrivateRepoButton, WorkImage } from '../../components/work'
import P from '../../components/paragraph'

const Work = () => (
  <Layout title="nemo">
    <Container maxW="container.xl">
      <Stack direction={['column', 'row']} my={4} spacing="24px" justify="space-between">
        <Title>
          NEMO Update <Badge>February 2023 - April 2023</Badge>
        </Title>
        <PrivateRepoButton />
      </Stack>
      <P>
        Contributed to modernising a Python port of NEMO&apos;s <code>tabplot</code> workflow
        with Dr. Peter Teuben, focusing on line and scatter plotting from tabular data and
        laying groundwork for Astropy table support.
      </P>
      <P>
        NEMO is an open-source stellar dynamics toolkit built around composable,
        Unix-style pipe-and-filter tools for simulating, analysing, and visualising
        N-body systems, tables, and FITS data.
      </P>
      <List ml={4} my={4}>
        <ListItem>
          <Meta>Technologies Used</Meta>
          <span>Python, Docopt, Matplotlib, NumPy, Astropy</span>
        </ListItem>
        <ListItem>
          <Meta>Scope</Meta>
          <span>CLI design, prototype evaluation, modular table I/O</span>
        </ListItem>
      </List>
      <Heading as="h3" size="md" mt={8} mb={4}>
        CLI &amp; Parser Evaluation
      </Heading>
      <P>
        Reviewed existing experimental scripts and parameter helpers (including{' '}
        <code>tabplot.py</code>, <code>ex2.py</code>, <code>ex6.py</code>, <code>ex10.py</code>,{' '}
        <code>ex11.py</code>, and <code>getParam.py</code>) before selecting <code>docopt</code>{' '}
        over <code>argparse</code> and <code>click</code> for clearer argument specifications and
        decoupling CLI parsing from the plotting logic.
      </P>
      <Heading as="h3" size="md" mt={8} mb={4}>
        Workflow &amp; Architecture
      </Heading>
      <P>
        Shaped the invocation around a required input table (<code>tabplot.py [options] TABLE</code>),
        a fast default plotting the first two columns, explicit output routing (<code>-s PLOTFILE</code>),
        standard double-dash long options, and a <code>-d</code> debug flag to inspect parsed options.
        Structured table reading so NumPy-based loading could be swapped or extended with Astropy
        tables.
      </P>
      <WorkImage src="/images/projects/nemo02.png" alt="nemo02" />
    </Container>
  </Layout>
)

export default Work
export { getServerSideProps } from '../../components/chakra'