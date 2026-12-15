import { Button } from '@astryxdesign/core/Button'
import { Card } from '@astryxdesign/core/Card'
import { Heading } from '@astryxdesign/core/Heading'
import { Text } from '@astryxdesign/core/Text'
import { VStack } from '@astryxdesign/core/VStack'

export default function App() {
  return (
    <main style={{ maxWidth: 640, margin: '0 auto', padding: '64px 24px' }}>
      <Card padding={6}>
        <VStack gap={3}>
          <Heading level={1}>website1.2</Heading>
          <Text color="secondary">
            Starter page built with Astryx. Open this folder in Claude Code and
            ask it to build your real site.
          </Text>
          <Button label="It works" onClick={() => alert('Astryx is set up!')} />
        </VStack>
      </Card>
    </main>
  )
}
