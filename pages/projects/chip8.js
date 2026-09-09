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
  import { Title, Meta } from '../../components/work'
  import { BsGithub } from 'react-icons/bs'
  import P from '../../components/paragraph'
  
  const Work = () => (
    <Layout title="chip8">
      <Container maxW="container.xl">
        <Stack direction={['column', 'row']} my={4} spacing='24px' justify="space-between">
          <Title>
            CHIP-8 System Emulator <Badge>April 2026 - June 2026</Badge>
          </Title>
          <Link href="https://github.com/Anonymous893/Chip8-Emulator" target="_blank">
            <Button leftIcon={<BsGithub/>} colorScheme="teal" size='sm' variant='solid'>
              View Source
            </Button>
          </Link>
        </Stack>
        <P>
          A C++ implementation of an 8-bit CHIP-8 virtual machine interpreter, designed to emulate the core instruction set and hardware architecture of 
          the original system. The project implements the complete fetch-decode-execute cycle, including 4KB of memory, 16 general-purpose registers, stack-based control flow, and all 35 core CHIP-8 opcodes.
        </P>
        <P>
        The interpreter also integrates SDL2 to emulate the CHIP-8's 64×32 monochrome display and keyboard input. 
        Timing and sound functionality are handled using std::chrono, with the delay and sound timers synchronised around the CHIP-8's 60Hz timer rate.
        </P>
        <P>
            To validate the implementation, Catch2 unit tests were used to test opcode execution and verify that individual instructions produced 
            the expected changes to registers, memory, and machine state. 
        </P>
        <List ml={4} my={4}>
          <ListItem>
            <Meta>Technologies Used</Meta>
            <span>C++, SDL2, Catch2</span>
          </ListItem>
        </List>
      </Container>
    </Layout>
  )
  
  export default Work
  export { getServerSideProps } from '../../components/chakra'  