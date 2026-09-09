import {
    Container,
    Badge,
    List,
    ListItem,
    Button,
    Stack,
    Heading
  } from '@chakra-ui/react'
  import Layout from '../../components/layouts/article'
  import { Title, WorkImage, Meta } from '../../components/work'
  import { BsGithub } from 'react-icons/bs'
  import P from '../../components/paragraph'
  
  const Work = () => (
    <Layout title="molDyn">
      <Container maxW="container.xl">
        <Stack direction={['column', 'row']} my={4} spacing='24px' justify="space-between">
          <Title>
              Molecular Dynamics <Badge>June 2020 - August 2020</Badge>
          </Title>
          <Button leftIcon={<BsGithub/>} colorScheme="teal" size='sm' variant='solid' isDisabled={true}>
            Private Repo
          </Button>
        </Stack>
        <P>
          High school research internship through the USAEOP REAP program at Johns Hopkins University and HEMI. Under the guidance of Dr. Mark Robbins and Marco Galvani, 
          I used molecular dynamics simulations to investigate how fluid viscosity changes with temperature and pressure.
        </P>
        <P>
          The project focused on the viscous behavior of 2,2,4-trimethylhexane, a model fluid relevant to the study of 
          lubricants and high-pressure fluid behavior. Simulations were used to explore how microscopic molecular interactions 
          produce measurable macroscopic properties such as viscosity.
        </P>
        <Heading as="h3" size="md" mt={8} mb={4}> Technologies </Heading>
        <List ml={4} my={4}>
          <ListItem>
            <Meta>Programming</Meta>
            <span>C++, Python (Matplotlib, NumPy) </span>
          </ListItem>
          <ListItem>
            <Meta>Simulation</Meta>
            <span>LAMMPS, AIREBO-M </span>
          </ListItem>
          <ListItem>
            <Meta>Computing</Meta>
            <span>Linux, SLURM, MARCC HPC cluster, Jupyter Notebook </span>
          </ListItem>
        </List>
        <Heading as="h3" size="md" mt={8} mb={4}> Research Background </Heading>
        <P>
          A fluid's macroscopic behaviour is determined by interactions between its constituent molecules. 
          Molecular dynamics provides a way to study this relationship by numerically simulating the motion of individual atoms and molecules using classical mechanics.
        </P>
        <P>
          One behaviour of interest was shear thinning, in which a fluid's apparent viscosity decreases under deformation. 
          Understanding how viscosity responds to environmental conditions such as pressure and temperature is important for applications 
          involving lubricants, where fluid properties influence heat dissipation and material performance.
        </P>
        <Heading as="h3" size="md" mt={8} mb={4}> Molecular Dynamics Simulation </Heading>
        <P>
          The simulations modeled the motion and interactions of atoms within the fluid. 
          Molecular dynamics uses Newtonian mechanics to update particle positions and velocities over time, 
          while quantities such as temperature and pressure emerge from the collective behaviour of the simulated system.
        </P>
        <P>
          I used LAMMPS, an established and highly optimised molecular dynamics package. This allowed the research to focus on simulation parameters, 
          interaction models, and analysis of the resulting data.
        </P>
        <P>
          The simulations used the AIREBO-M potential to model interactions between atoms in the 2,2,4-trimethylhexane system. 
          AIREBO-M is an extension of the AIREBO family of interatomic potentials designed for applications involving high-pressure conditions.
        </P>
        <P>
          The interaction model determines how forces between atoms are calculated, which in turn affects the simulated motion of 
          the molecules and the macroscopic properties measured from the system.
        </P>
        <P>
          Molecular dynamics simulations can require a lot of computationation. 
          To deal with this, jobs were submitted to the MARCC high-performance computing cluster using Linux and the SLURM workload manager.
        </P>
        <P>
          Technical milestones and results were summarised in a formal presentation at the conclusion of the internship, 
          providing an opportunity to communicate the project's methodology, results, learnings outcomes, and challenges to a broader audience.
        </P>
        <WorkImage src="/images/projects/md01.png" alt="Screenshots" />
        <WorkImage src="/images/projects/md02.png" alt="Screenshots" />
      </Container>
    </Layout>
  )
  
  export default Work
  export { getServerSideProps } from '../../components/chakra'