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
  import { Title, Meta } from '../../components/work'
  import { BsGithub } from 'react-icons/bs'
  import P from '../../components/paragraph'
  
  const Work = () => (
    <Layout title="stegDetect">
      <Container maxW="container.xl">
        <Stack direction={['column', 'row']} my={4} spacing='24px' justify="space-between">
          <Title>
              StegDetect <Badge>June 2024 - August 2024</Badge>
          </Title>
          <Button leftIcon={<BsGithub/>} colorScheme="teal" size='sm' variant='solid' isDisabled={true}>
            Private Repo
          </Button>
        </Stack>
        <P>
        A full-stack machine learning application developed during my 2024 BAH internship to detect steganography in digital images. 
        The system uses convolutional neural networks to identify hidden information embedded using common steganographic techniques.
        </P>
        <P>
        Steganography is the practice of concealing information within another medium, 
        such as an image or video. StegDetect focused on detecting hidden data produced using Least Significant Bit (LSB) and F5 steganography techniques.
        </P>
        <P>
        StegDetect detects LSB and F5 steganography with 95% accuracy. The training and testing datasets were compiled with webscraping social media sites. Half of the collected images were embedded with random text messages using the F5 and LSB methods.
        </P>
        <Heading as="h3" size="md" mt={8} mb={4}> Technologies </Heading>
        <List ml={4} my={4}>
          <ListItem>
            <Meta>Frontend</Meta>
            <span>Next.js, React, Tailwind CSS</span>
          </ListItem>
          <ListItem>
            <Meta>Backend</Meta>
            <span>Python, Flask, TensorFlow, Java</span>
          </ListItem>
          <ListItem>
            <Meta>DevOps</Meta>
            <span>AWS EC2, CUDA</span>
          </ListItem>
        </List>
        <Heading as="h3" size="md" mt={8} mb={4}> Dataset Generation </Heading>
        <P>
          Training and testing data were assembled from images collected through automated web scraping and downloading picture datasets. 
          To create labeled examples for supervised learning, a portion of the collected images were modified by embedding randomly generated text using the LSB and F5 algorithms.
        </P>
        <P>
          Python and Pandas were used to automate data preparation and preprocessing before steganographic embedding. Automating this portion of the workflow reduced preprocessing time by 
          approximately <strong> 20%</strong>, making it easier to generate a dataset with 1000+ images.
          A Java-based automation tool was developed to generate these steganographic images at scale. 
          This created paired examples of original and modified images that could be used to train and evaluate the detection models.
        </P>
        <Heading as="h3" size="md" mt={8} mb={4}> CNN Classification </Heading>
        <P>
          The detection system uses convolutional neural networks trained with TensorFlow to classify images according to 
          whether hidden steganographic information is present. The models were trained to recognise patterns associated with the 
          image modifications introduced by the LSB and F5 embedding processes. The resulting models achieved up to <strong>95% accuracy</strong> on the evaluated dataset.
        </P>
        <P>
          Training image-classification models across a large dataset required substantial computational resources. 
          The project used CUDA-enabled GPUs through AWS EC2 to accelerate model training and image processing.
          Cloud compute resources were optimised to reduce training cycle time by approximately <strong>40%</strong>, 
          allowing experiments to be completed more quickly and making model changes more practical.
        </P>
        <P>
          The machine learning pipeline was integrated into a full-stack web application. 
          A Flask backend handled model inference and application logic, while the React-based frontend provided the user interface for interacting with the detection system.
        </P>
        <Heading as="h3" size="md" mt={8} mb={4}> Communication </Heading>
        <P>
          Technical milestones and results were summarised in a formal presentation at the conclusion of the internship, 
          providing an opportunity to communicate the project's methodology, machine learning results, and engineering challenges to a broader audience.
        </P>
      </Container>
    </Layout>
  )
  
  export default Work
  export { getServerSideProps } from '../../components/chakra'