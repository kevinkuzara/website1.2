import { useState } from 'react'
import { Settle } from '@lucasmarkes/hairline/react'
import { Slider } from '@astryxdesign/core/Slider'
import { Button } from '@astryxdesign/core/Button'
import { Heading } from '@astryxdesign/core/Heading'
import { HStack } from '@astryxdesign/core/HStack'
import { Link } from '@astryxdesign/core/Link'
import { Text } from '@astryxdesign/core/Text'
import { VStack } from '@astryxdesign/core/VStack'
import {
  actuallyIs,
  arc,
  bookHref,
  capabilities,
  contact,
  figures,
  looksLike,
  nav,
  pillars,
  stages,
  team,
} from './content'

function Squared({ base }: { base: string }) {
  return (
    <>
      {base}
      <sup className="sq">2</sup>
    </>
  )
}

function Container({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <VStack className={`container ${className}`} gap={0}>
      {children}
    </VStack>
  )
}

function SiteNav() {
  return (
    <HStack as="header" className="nav" gap={0}>
      <HStack className="container nav__inner" gap={4} vAlign="center">
        <Link href="#top" className="wordmark" color="inherit" label="VTC² home">
          <Squared base="VTC" />
        </Link>
        <HStack as="nav" className="nav__links" gap={6} aria-label="Main">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} color="inherit">
              {item.label}
            </Link>
          ))}
        </HStack>
        <Button variant="primary" label="Book a meet & greet" href={bookHref} />
      </HStack>
    </HStack>
  )
}

/* 1. The hero: the headline, and twelve crooked tiles the visitor pulls into a tree */
function Hero() {
  return (
    <VStack as="section" id="top" className="hero" gap={0}>
      <Container className="hero__grid">
        <Heading color="inherit" level={1} className="hero__head">
          Cut through complexity.
        </Heading>
        <VStack className="hero__figure" gap={0}>
          <Settle
            className="hero__settle"
            intensity={0.6}
            play
            label="Twelve tiles lie crooked round a hub. As your pointer nears, they slide into a tree and the links draw in."
          />
          <Text color="inherit" className="hero__hint">
            Move toward the tiles: the crooked ones fall into line.
          </Text>
        </VStack>
        <VStack className="hero__text" gap={5}>
          <Text as="p" type="large" color="inherit" className="lead hero__lead">
            Agile and leadership coaching that gets teams less wrong, every day.
          </Text>
          <HStack gap={5} wrap="wrap" vAlign="center" className="actions">
            <Button variant="primary" size="lg" label="Book a meet & greet" href={bookHref} />
            <Link href="#illusion" color="inherit" className="quiet-link">
              See what we correct
            </Link>
          </HStack>
        </VStack>
      </Container>
    </VStack>
  )
}

/* 2. The efficiency illusion: the visitor strikes each "looks like" line; the truth comes up when all three are corrected */
function Illusion() {
  const [struck, setStruck] = useState<boolean[]>(() => looksLike.map(() => false))
  const done = struck.every(Boolean)
  const toggle = (i: number) => setStruck((prev) => prev.map((v, j) => (j === i ? !v : v)))
  return (
    <VStack as="section" id="illusion" className="section illusion" gap={0}>
      <Container>
        <VStack className="illusion__head" gap={4}>
          <Heading color="inherit" level={2}>
            The efficiency illusion.
          </Heading>
          <Text as="p" type="large" color="inherit" className="lead">
            What a team looks like from the steering meeting. Take the red pen to each line.
          </Text>
        </VStack>
        <VStack className="proof" gap={0}>
          <Text color="inherit" className="proof__label">
            Looks like
          </Text>
          <VStack as="ul" className="proof__struck" gap={0}>
            {looksLike.map((line, i) => (
              <VStack as="li" key={line} gap={0}>
                <button
                  type="button"
                  className={`pen-line${struck[i] ? ' is-struck' : ''}`}
                  aria-pressed={struck[i]}
                  onClick={() => toggle(i)}
                >
                  <span className="pen-line__text">{line}</span>
                  <span className="pen-line__ink" aria-hidden="true" />
                </button>
              </VStack>
            ))}
          </VStack>
          <HStack className="proof__meta" gap={4} vAlign="center" wrap="wrap">
            <Text color="inherit" className="proof__count" aria-live="polite">
              {done ? 'All three corrected.' : `${struck.filter(Boolean).length} of ${looksLike.length} corrected`}
            </Text>
            {!done && (
              <button
                type="button"
                className="text-button"
                onClick={() => setStruck(looksLike.map(() => true))}
              >
                Correct them all
              </button>
            )}
          </HStack>
          <VStack className={`proof__truth${done ? ' is-revealed' : ''}`} gap={0}>
            <Text color="inherit" className="proof__label proof__label--fix">
              Actually is
            </Text>
            <VStack className="proof__fix" gap={0}>
              {actuallyIs.map((line) => (
                <Text key={line} color="inherit" className="fix">
                  {line}
                </Text>
              ))}
            </VStack>
          </VStack>
        </VStack>
      </Container>
    </VStack>
  )
}

/* 3. The name, spelled out */
function Name() {
  return (
    <VStack as="section" className="band band--ink" gap={0}>
      <Container className="name">
        <VStack className="name__head" gap={4}>
          <Heading color="inherit" level={2}>
            Four words in a name.
          </Heading>
          <Text as="p" type="large" color="inherit" className="lead">
            Where vision meets value.
          </Text>
        </VStack>
        <VStack as="ul" className="name__letters" gap={0}>
          {pillars.map((p) => (
            <VStack as="li" key={p.word} className="pillar" gap={2}>
              <Text color="inherit" className="pillar__letter" aria-hidden="true">
                {p.letter}
              </Text>
              <Text color="inherit" className="pillar__word">
                {p.word}
              </Text>
            </VStack>
          ))}
        </VStack>
      </Container>
    </VStack>
  )
}

/* 4. Capabilities, set as one run-in list */
function Capabilities() {
  return (
    <VStack as="section" id="capabilities" className="section" gap={0}>
      <Container className="caps">
        <VStack className="caps__head" gap={4}>
          <Heading color="inherit" level={2}>
            Six ways we help.
          </Heading>
          <Text as="p" type="large" color="inherit" className="lead">
            Sprint board to boardroom, in federal and regulated work.
          </Text>
        </VStack>
        <VStack as="ul" className="runin" gap={0}>
          {capabilities.map((c) => (
            <VStack as="li" key={c.title} className="runin__item" gap={0}>
              <Heading color="inherit" level={3} className="runin__title">
                {c.title}
              </Heading>
              <Text as="p" color="inherit" className="runin__line">
                {c.line}
              </Text>
            </VStack>
          ))}
        </VStack>
      </Container>
    </VStack>
  )
}

/* 5. The engagement: four stages on one straight line */
function Process() {
  return (
    <VStack as="section" id="process" className="section section--tight" gap={0}>
      <Container>
        <VStack className="process__head" gap={4}>
          <Heading color="inherit" level={2}>
            One line, four stages.
          </Heading>
          <Text as="p" type="large" color="inherit" className="lead">
            Every engagement runs the same straight route, at your pace.
          </Text>
        </VStack>
        <VStack as="ol" className="line" gap={0}>
          {stages.map((s) => (
            <VStack as="li" key={s.id} className="line__stop" gap={3}>
              <Heading color="inherit" level={3} className="line__name">
                {s.name}
              </Heading>
              <Text as="p" color="inherit">
                {s.line}
              </Text>
            </VStack>
          ))}
        </VStack>
      </Container>
    </VStack>
  )
}

/* 6. The Manager to Leader arc: the visitor drags a manager through three phases into a leader */
function Arc() {
  const [progress, setProgress] = useState(0)
  const p = progress / 100
  const reached = (i: number) => progress >= Math.round(((i + 1) * 100) / arc.length)
  return (
    <VStack as="section" id="arc" className="section arc" gap={0}>
      <Container>
        <VStack className="arc__head" gap={3}>
          <Heading color="inherit" level={2} className="arc__title">
            The Manager to Leader arc.
          </Heading>
          <Text as="p" type="large" color="inherit" className="lead">
            Our flagship. Not a shortcut course that ends in burnout. Drag it through the three phases.
          </Text>
        </VStack>
        <HStack
          className={`arc__words${progress === 100 ? ' is-done' : ''}`}
          gap={0}
          aria-hidden="true"
          style={{ '--p': p, '--strike-p': Math.min(1, p * 1.5) } as React.CSSProperties}
        >
          <Text as="span" color="inherit" className="arc__from">
            Manager
            <span className="arc__ink" />
          </Text>
          <Text color="inherit" className="fix arc__to">
            Leader
          </Text>
        </HStack>
        <VStack className="arc__control" gap={0}>
          <Slider
            label="Coach a manager into a leader"
            isLabelHidden
            value={progress}
            onChange={(v: number) => setProgress(v)}
            min={0}
            max={100}
            step={1}
            valueDisplay="none"
            formatValue={(v: number) => (v >= 100 ? 'Leader' : `Phase ${Math.min(arc.length, Math.floor(v / (100 / arc.length)) + 1)}`)}
            marks={arc.map((_, i) => ({ value: Math.round(((i + 1) * 100) / arc.length) }))}
          />
        </VStack>
        <VStack as="ol" className="arc__phases" gap={0}>
          {arc.map((s, i) => (
            <VStack as="li" key={s.name} className={`phase${reached(i) ? ' is-reached' : ''}`} gap={2}>
              <Text color="inherit" className="phase__n">
                Phase {i + 1}
              </Text>
              <Heading color="inherit" level={3}>
                {s.name}
              </Heading>
              <Text as="p" color="inherit">
                {s.line}
              </Text>
            </VStack>
          ))}
        </VStack>
      </Container>
    </VStack>
  )
}

/* 7. The team */
function Team() {
  return (
    <VStack as="section" id="team" className="section section--tight" gap={0}>
      <Container className="team">
        <VStack className="team__head" gap={4}>
          <Heading color="inherit" level={2}>
            The three people you will actually work with.
          </Heading>
          <HStack as="ul" className="figures" gap={0}>
            {figures.map((f) => (
              <VStack as="li" key={f.value} className="figure" gap={1}>
                <Text color="inherit" className="figure__value">
                  {f.value}
                </Text>
                <Text color="inherit" className="figure__label">
                  {f.label}
                </Text>
              </VStack>
            ))}
          </HStack>
        </VStack>
        <VStack as="ul" className="people" gap={0}>
          {team.map((p) => (
            <VStack as="li" key={p.name} className="person" gap={2}>
              <Heading color="inherit" level={3} className="person__name">
                {p.name}
              </Heading>
              <Text color="inherit" className="person__role">
                {p.role}
              </Text>
              <Text as="p" color="inherit">
                {p.line}
              </Text>
            </VStack>
          ))}
        </VStack>
      </Container>
    </VStack>
  )
}

/* 8. The close: a field of red */
function Book() {
  return (
    <VStack as="section" id="contact" className="close" gap={0}>
      <Container className="close__inner">
        <Heading color="inherit" level={2} className="close__head">
          Renovate your culture. Reach new heights.
        </Heading>
        <VStack className="close__act" gap={5}>
          <Text as="p" type="large" color="inherit" className="close__lead">
            Start with a factual, zero-pitch meet &amp; greet in {contact.place}, or on a call.
          </Text>
          <HStack gap={3} wrap="wrap">
            <Button variant="secondary" size="lg" label={`Email ${contact.email}`} href={bookHref} />
            <Button variant="secondary" size="lg" label={`Call ${contact.phone}`} href={contact.phoneHref} />
          </HStack>
        </VStack>
      </Container>
    </VStack>
  )
}

/* 9. Footer */
function Footer() {
  return (
    <VStack as="footer" className="footer" gap={0}>
      <Container className="footer__inner">
        <Text as="p" color="inherit" className="footer__motto">
          Get less wrong, daily.
        </Text>
        <HStack className="footer__row" gap={6} wrap="wrap">
          <Text color="inherit" className="footer__mark">
            <Squared base="VTC" />
          </Text>
          <HStack className="footer__links" gap={6} wrap="wrap">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} color="inherit">
                {item.label}
              </Link>
            ))}
            <Link href={contact.linkedin} color="inherit" isExternalLink>
              LinkedIn
            </Link>
            <Link href={contact.instagram} color="inherit" isExternalLink>
              Instagram
            </Link>
          </HStack>
          <Text color="inherit" className="footer__legal">
            © 2026 Communication and Collaboration, LLC. Made in RVA.
          </Text>
        </HStack>
      </Container>
    </VStack>
  )
}

export default function App() {
  return (
    <>
      <SiteNav />
      <VStack as="main" gap={0}>
        <Hero />
        <Illusion />
        <Name />
        <Capabilities />
        <Process />
        <Arc />
        <Team />
        <Book />
      </VStack>
      <Footer />
    </>
  )
}
