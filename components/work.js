import NextLink from 'next/link'
import { Heading, Box, Image, Link, Badge, Button, useColorModeValue } from '@chakra-ui/react'
import { ChevronRightIcon } from '@chakra-ui/icons'
import { BsGithub } from 'react-icons/bs'

export const Title = ({ children }) => (
  <Box mt={2}>
    <NextLink href="/projects" passHref>
      <Link>Projects</Link>
    </NextLink>
    <span>
      {' '}
      <ChevronRightIcon />{' '}
    </span>
    <Heading display="inline-block" as="h3" fontSize={20} mb={4}>
      {children}
    </Heading>
  </Box>
)

export const WorkImage = ({ src, alt }) => (
  <Image borderRadius="lg" w="full" src={src} alt={alt} mb={4} />
)

export const Meta = ({ children }) => (
  <Badge
    colorScheme="green"
    mr={2}
    _light={{ bg: '#e3d5c3', color: '#4a3326' }}
  >
    {children}
  </Badge>
)

export const Tag = ({ children }) => (
  <Badge
    variant="subtle"
    colorScheme="teal"
    mr={2}
    _light={{ bg: '#e3d5c3', color: '#4a3326' }}
  >
    {children}
  </Badge>
)

export const ProjectButton = ({ href, children = 'View Source', ...props }) => {
  const bg = useColorModeValue('#6b4c3b', 'teal.200')
  const color = useColorModeValue('white', '#1a202c')
  const hoverBg = useColorModeValue('#563c2e', 'teal.300')

  return (
    <Link href={href} target="_blank">
      <Button
        leftIcon={<BsGithub />}
        bg={bg}
        color={color}
        _hover={{ bg: hoverBg }}
        size="sm"
        variant="solid"
        {...props}
      >
        {children}
      </Button>
    </Link>
  )
}

export const PrivateRepoButton = ({ children = 'Private Repo', ...props }) => {
  const bg = useColorModeValue('#d8c7b3', 'whiteAlpha.200')
  const color = useColorModeValue('#5c4638', 'whiteAlpha.700')

  return (
    <Button
      leftIcon={<BsGithub />}
      bg={bg}
      color={color}
      size="sm"
      variant="solid"
      isDisabled
      _disabled={{
        bg,
        color,
        opacity: 0.85,
        cursor: 'not-allowed'
      }}
      {...props}
    >
      {children}
    </Button>
  )
}