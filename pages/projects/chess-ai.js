import {
  Container,
  Badge,
  Link,
  List,
  ListItem,
  Stack
} from '@chakra-ui/react'
import Layout from '../../components/layouts/article'
import { Title, WorkImage, Meta, ProjectButton } from '../../components/work'
import P from '../../components/paragraph'
import { ExternalLinkIcon } from '@chakra-ui/icons'

const Work = () => (
  <Layout title="chessAi">
    <Container maxW="container.xl">
      <Stack direction={['column', 'row']} my={4} spacing="24px" justify="space-between">
        <Title>
          Chess AI <Badge>May 2022 - September 2022, Rebuilt November 2026</Badge>
        </Title>
        <ProjectButton href="https://github.com/Anonymous893/Chess-AI">
          View Source
        </ProjectButton>
      </Stack>
      <P>
        A browser-only chess game where you play against a custom chess engine written in TypeScript. There is no backend: the board, rules,
        game state and search all run in the browser, and the engine searches inside a Web Worker so the interface stays responsive while it thinks.
      </P>
      <P>
        The project started in 2022 as a JavaScript minimax/alpha-beta engine at depth 3–5. It has been rebuilt in 2026. The search now uses iterative deepening, principal variation search, a transposition table,
        quiescence search, null-move pruning, late move reductions and killer/history move ordering.
      </P>

      <List ml={4} my={4}>
        <ListItem>
          <Meta>Website</Meta>
          <Link href="https://chess-ai-red.vercel.app/" target="_blank">
            chess-ai-red.vercel.app <ExternalLinkIcon mx="2px" />
          </Link>
        </ListItem>
        <ListItem>
          <Meta>Languages</Meta>
          <span>TypeScript, HTML, CSS</span>
        </ListItem>
        <ListItem>
          <Meta>Frameworks &amp; Libraries</Meta>
          <span>React, Vite, chess.js (rules only)</span>
        </ListItem>
        <ListItem>
          <Meta>Testing &amp; Deployment</Meta>
          <span>Vitest, Vercel</span>
        </ListItem>
      </List>

      <P>
        The engine represents the board with 0x88 squares and makes and undoes moves with Zobrist hashing.
        Search is negamax with principal variation search and alpha-beta, deepened iteratively until the
        time limit. A transposition table reuses earlier results, quiescence search resolves captures before
        scoring, and null-move pruning, late move reductions and move ordering keep the tree small.
      </P>

      <P>
        Evaluation is tapered between middlegame and endgame using PeSTO piece-square tables, plus material,
        pawn structure, passed pawns, rook placement, the bishop pair and an endgame king-drive term.
        A small opening book gives games variety. The five difficulty levels vary depth, time and the amount
        of randomness, so the easier levels make plausible mistakes rather than just searching less.
      </P>

      <P>
        The React interface supports drag, click and keyboard play, with hints, take back, promotion choice,
        a step-through move list, PGN copy, an evaluation bar, live depth/nodes/PV statistics and saved games
        in localStorage. The engine&apos;s move generator is checked with perft tests against chess.js and
        published counts.
      </P>

      <P>
        Compared with the first version, the rebuilt search is dramatically faster and stronger. On one machine,
        a depth-4 opening search went from about 9.2 seconds to about 36 milliseconds, and the new engine
        won 20–0 against the original at 50 ms per move and 9–1–0 at 100 ms per move. These numbers are
        machine-dependent; the repo includes benchmark and match scripts to repeat them.
      </P>
      <WorkImage src="/images/projects/chess-ai-02.png" alt="Screenshots" />
    </Container>
  </Layout>
)

export default Work
export { getServerSideProps } from '../../components/chakra'