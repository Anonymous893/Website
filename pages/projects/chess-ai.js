import {
    Container,
    Badge,
    Link,
    List,
    ListItem,
    Button,
    Stack
  } from '@chakra-ui/react'
  import Layout from '../../components/layouts/article'
  import { Title, WorkImage, Meta } from '../../components/work'
  import { BsGithub } from 'react-icons/bs'
  import P from '../../components/paragraph'
  import { ExternalLinkIcon } from '@chakra-ui/icons'
  
  const Work = () => (
    <Layout title="chessAi">
      <Container maxW="container.xl">
        <Stack direction={['column', 'row']} my={4} spacing='24px' justify="space-between">
          <Title>
            Chess AI <Badge>May 2022 - September 2022</Badge>
          </Title>
          <Link href="https://github.com/Anonymous893/Chess-AI" target="_blank">
            <Button leftIcon={<BsGithub/>} colorScheme="teal" size='sm' variant='solid'>
              View Source
            </Button>
          </Link>
        </Stack>
        <P>
          A browser-based chess game where players compete against an AI opponent. 
          The project was built to explore game tree search and decision-making algorithms by implementing a 
          chess engine capable of selecting moves based on future game states.
        </P>
        <P>
        The AI evaluates possible moves using the minimax algorithm with alpha-beta pruning, 
        allowing it to search ahead while avoiding unnecessary calculations.
        </P>

        <List ml={4} my={4}>
          <ListItem>
            <Meta>Website</Meta>
            <Link href="https://chess-ai-red.vercel.app/">
              chess-ai-red.vercel.app// <ExternalLinkIcon mx="2px" />
            </Link>
          </ListItem>
          <ListItem>
            <Meta>Frontend</Meta>
            <span>React, HTML, CSS</span>
          </ListItem>
          <ListItem>
            <Meta>Backend</Meta>
            <span>JavaScript</span>
          </ListItem>
          <ListItem>
            <Meta>DevOps</Meta>
            <span>Vercel</span>
          </ListItem>
        </List>

        <P>
          The chess AI uses the minimax algorithm to evaluate potential moves several turns into the future. 
          The algorithm models the game as a series of alternating decisions: the AI attempts to maximise the evaluation of the board, 
          while assuming that the opposing player will make moves that minimise it.
        </P>
        <P>
          This allows the AI to choose moves based not only on the immediate position, but also on the possible responses that follow. 
          Each candidate move creates additional game states that can be evaluated recursively until the search reaches its stopping condition.
        </P>
        <P>
          Searching every possible sequence of chess moves quickly becomes computationally expensive. 
          To make minimax practical, the engine uses alpha-beta pruning to eliminate branches of the search tree that cannot affect the final decision.
        </P>
        <P>
          By keeping track of the best options already found for both players, 
          the algorithm can stop exploring a branch once it is clear that the opponent would never allow 
          that position to occur. This reduces the number of positions that need to be evaluated while preserving 
          the result of the minimax search. The depths of the alpha-beta pruning ranges from 3 to 5.
        </P>
        <WorkImage src="/images/projects/chess-ai-02.png" alt="Screenshots" />
      </Container>
    </Layout>
  )
  
  export default Work
  export { getServerSideProps } from '../../components/chakra'  