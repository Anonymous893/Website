import { Box, Text, Flex, Input, useColorModeValue } from '@chakra-ui/react'
import { useState, useEffect, useRef } from 'react'

const SKILLS = {
  languages: [
    'Python', 'Java', 'HTML/CSS', 'JavaScript', 'C', 'C++',
    'TypeScript', 'Assembly (MIPS)', 'SQL', 'R', 'SAS', 'Rust'
  ],
  tech: [
    'React', 'Node.js', 'MongoDB', 'Flask', 'AWS (EC2/S3)',
    'Tailwind CSS', 'Next.js', 'PostgreSQL', 'SQLite', 'Pytest', 'Catch2', 'Git',
    'Docker', 'Tensorflow', 'Chakra UI'
  ],
  interests: [
    'Full-stack engineering',
    'Machine learning',
    'Systems & infrastructure',
    'Data analysis',
    'Cloud computing'
  ]
}

const COMMANDS = ['help', 'ls', 'languages', 'tech', 'interests', 'clear']

const Terminal = () => {
  const [history, setHistory] = useState([
    { type: 'out', val: 'Welcome. Type "help" or press Tab to autocomplete.' }
  ])
  const [input, setInput] = useState('')
  const [cmdHistory, setCmdHistory] = useState([])
  const [historyIdx, setHistoryIdx] = useState(-1)

  const scrollRef = useRef(null)
  const inputRef = useRef(null)

  const surfaceBg = useColorModeValue('blackAlpha.50', 'whiteAlpha.100')
  const headerBg = useColorModeValue('blackAlpha.100', 'whiteAlpha.200')
  const borderColor = useColorModeValue('gray.200', 'whiteAlpha.300')
  const mutedColor = useColorModeValue('gray.600', 'whiteAlpha.700')
  const accentColor = useColorModeValue('#6b4c3b', 'grassTeal')

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [history])

  const runCommand = (raw) => {
    const trimmed = raw.trim()
    const cmd = trimmed.toLowerCase()

    if (!cmd) return

    if (cmd === 'clear') {
      setHistory([])
      setCmdHistory((prev) => [...prev, trimmed])
      setHistoryIdx(-1)
      return
    }

    let response
    if (cmd === 'help') {
      response =
        'Commands: ls, languages, tech, interests, clear (also supports cat <section>)'
    } else if (cmd === 'ls') {
      response = Object.keys(SKILLS).join('   ')
    } else if (cmd.startsWith('cat ')) {
      const topic = cmd.replace(/^cat\s+/, '')
      response = SKILLS[topic]
        ? SKILLS[topic].join(' • ')
        : `cat: ${topic}: No such file or section`
    } else if (SKILLS[cmd]) {
      response = SKILLS[cmd].join(' • ')
    } else {
      response = `Command not found: ${trimmed}. Type "help".`
    }

    setHistory((prev) => [
      ...prev,
      { type: 'in', val: trimmed },
      { type: 'out', val: response }
    ])
    setCmdHistory((prev) => [...prev, trimmed])
    setHistoryIdx(-1)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      runCommand(input)
      setInput('')
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (!cmdHistory.length) return
      const nextIdx =
        historyIdx === -1 ? cmdHistory.length - 1 : Math.max(0, historyIdx - 1)
      setHistoryIdx(nextIdx)
      setInput(cmdHistory[nextIdx])
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (historyIdx === -1) return
      const nextIdx = historyIdx + 1
      if (nextIdx >= cmdHistory.length) {
        setHistoryIdx(-1)
        setInput('')
      } else {
        setHistoryIdx(nextIdx)
        setInput(cmdHistory[nextIdx])
      }
    } else if (e.key === 'Tab') {
      e.preventDefault()
      const q = input.trim().toLowerCase()
      if (!q) return
      const match = COMMANDS.find((c) => c.startsWith(q))
      if (match) setInput(match)
    }
  }

  return (
    <Box
      fontFamily="mono"
      fontSize="sm"
      bg={surfaceBg}
      borderRadius="lg"
      border="1px solid"
      borderColor={borderColor}
      overflow="hidden"
      onClick={() => inputRef.current?.focus()}
      cursor="text"
    >
      <Flex
        align="center"
        justify="space-between"
        px={3}
        py={2}
        bg={headerBg}
        borderBottom="1px solid"
        borderColor={borderColor}
      >
        <Flex gap={1.5}>
          <Box w="10px" h="10px" borderRadius="full" bg="red.400" opacity={0.8} />
          <Box w="10px" h="10px" borderRadius="full" bg="yellow.400" opacity={0.8} />
          <Box w="10px" h="10px" borderRadius="full" bg="green.400" opacity={0.8} />
        </Flex>
        <Text fontSize="xs" color={mutedColor}>
          ~/skills
        </Text>
        <Box w="36px" />
      </Flex>

      <Box p={4}>
        <Box h="200px" overflowY="auto" ref={scrollRef} mb={2}>
          {history.map((line, i) => (
            <Text
              key={i}
              color={line.type === 'in' ? accentColor : 'inherit'}
              mb={1}
              whiteSpace="pre-wrap"
            >
              {line.type === 'in' ? `λ ${line.val}` : line.val}
            </Text>
          ))}
        </Box>

        <Flex align="center">
          <Text color={accentColor} mr={2}>
            λ
          </Text>
          <Input
            ref={inputRef}
            aria-label="Terminal command input"
            variant="unstyled"
            placeholder="Try 'help', 'ls', or 'cat languages'..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
          />
        </Flex>
      </Box>
    </Box>
  )
}

export default Terminal