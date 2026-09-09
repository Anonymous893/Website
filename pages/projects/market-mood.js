import {
    Container,
    Badge,
    Link,
    List,
    ListItem,
    Button,
    Stack,
    Heading,
    Divider
  } from '@chakra-ui/react'
  import Layout from '../../components/layouts/article'
  import { Title, WorkImage, Meta } from '../../components/work'
  import { BsGithub } from 'react-icons/bs'
  import P from '../../components/paragraph'
  
  const Work = () => (
    <Layout title="marketMood">
      <Container maxW="container.xl">
        <Stack direction={['column', 'row']} my={4} spacing='24px' justify="space-between">
          <Title>
              Market Mood Detector <Badge>December 2022 - September 2026</Badge>
          </Title>
          <Link href="https://github.com/Anonymous893/Market-Mood-Detector" target="_blank">
            <Button leftIcon={<BsGithub/>} colorScheme="teal" size='sm' variant='solid'>
              View Source
            </Button>
          </Link>
        </Stack>
        <P>
          A financial sentiment dashboard that analyses current stock news with FinBERT, generates confidence-backed market-mood signals, 
          and visualises historical sentiment trends.
        </P>
        <P>
          The project combines a React frontend with a FastAPI backend to create an end-to-end financial NLP pipeline. 
          Users enter a stock ticker, the backend retrieves current news, removes duplicate stories, evaluates each article with FinBERT, 
          and aggregates the results into an overall market-mood signal.
        </P>
        <Heading as="h3" size="md" mt={8} mb={4}> Technologies </Heading>
        <List ml={4} my={4}>
          <ListItem>
            <Meta>Frontend</Meta>
            <span>React 18, Vite, Tailwind CSS, Recharts, Axios, Lucide React</span>
          </ListItem>
          <ListItem>
            <Meta>Backend</Meta>
            <span>FastAPI, Uvicorn, Pydantic, httpx, FinBERT, feedparser, SQLite</span>
          </ListItem>
          <ListItem>
            <Meta>DevOps</Meta>
            <span>Docker, Pytest</span>
          </ListItem>
          <ListItem>
            <Meta>Data Source</Meta>
            <span>Yahoo Finance RSS</span>
          </ListItem>
        </List>
        <Divider my={8} />
        <Heading as="h3" size="md" mt={8} mb={4}> Analysis Pipeline </Heading>
        <P> 
          The analysis begins by collecting recent financial news associated with the selected ticker. 
          Before sentiment analysis, the backend performs two levels of deduplication: MD5 hashing removes exact duplicates, 
          while SequenceMatcher identifies highly similar stories. 
        </P>
        <P> 
          The remaining articles are passed through FinBERT, a transformer-based NLP model designed for financial text. 
          Each article is classified as bullish, neutral, or bearish and assigned a sentiment score between -1 and +1. 
        </P>
        <P>
          These article-level signals are then aggregated into an overall market-mood score. Stronger and more recent signals receive greater influence, 
          while weak neutral stories have less impact on the final result.
        </P>
        <Heading as="h3" size="md" mt={8} mb={4}> Market-Mood Signal </Heading>
        <P>
          The aggregated sentiment is translated into a market mood: Strong Buy, Buy, Hold, Sell, or Strong Sell. 
          When the available evidence is too limited, the system returns Insufficient Data instead of producing an unreliable signal.
        </P>
        <P>
          The verdict describes the direction and strength of sentiment expressed in the collected news, 
          rather than attempting to predict a stock's future price.
        </P>
        <Heading as="h3" size="md" mt={8} mb={4}> Confidence Scoring </Heading>
        <P>
          In addition to the sentiment signal, the system calculates a confidence score from 0% to 100%. 
          Rather than treating sentiment strength alone as evidence of reliability, the score combines multiple characteristics of the available news:
          signal magnitude, consensus strength, article volume, source quality, recency, source stability.
        </P>
        <Heading as="h3" size="md" mt={8} mb={4}> Screenshots </Heading>
        <P>
          Some screenshots from the project:
        </P>
        <WorkImage src="/images/projects/market-mood-02.png" alt="Screenshots" /> 
      </Container>
    </Layout>
  )
  
  export default Work
  export { getServerSideProps } from '../../components/chakra'