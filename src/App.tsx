import { useState } from 'react'
import { Button } from '@astryxdesign/core/Button'
import { Heading } from '@astryxdesign/core/Heading'
import { HStack } from '@astryxdesign/core/HStack'
import { Link } from '@astryxdesign/core/Link'
import { SegmentedControl, SegmentedControlItem } from '@astryxdesign/core/SegmentedControl'
import { Text } from '@astryxdesign/core/Text'
import { VStack } from '@astryxdesign/core/VStack'
import {
  actuallyIs,
  arc,
  board,
  bookHref,
  capabilities,
  contact,
  figures,
  looksLike,
  nav,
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

function Board() {
  return (
    <VStack className="board" gap={0} aria-label="An example engagement board" data-slot="hero" data-kind="product" data-alt="A real VTC² engagement board, once one can be shown">
      <HStack className="board__head" gap={3} vAlign="center">
        <Text color="inherit" className="board__title">
          Engagement board
        </Text>
        <Text color="inherit" className="chip chip--cool">
          Example
        </Text>
      </HStack>
      <VStack as="ul" className="board__cols" gap={0}>
        {board.map((col) => (
          <VStack as="li" key={col.stage} className="col" gap={3}>
            <HStack className="col__head" gap={2} vAlign="center">
              <Text color="inherit" className="col__name">
                {col.stage}
              </Text>
              <Text color="inherit" className="measured col__count">
                {col.cards.length}
              </Text>
            </HStack>
            <VStack as="ul" gap={3}>
              {col.cards.map((card) => (
                <VStack as="li" key={card.id} className={`card${'now' in card ? ' card--now' : ''}`} gap={3}>
                  <Text color="inherit" className="measured card__id">
                    {card.id}
                  </Text>
                  <Text as="p" color="inherit" className="card__title">
                    {card.title}
                  </Text>
                  <HStack gap={2} wrap="wrap">
                    <Text color="inherit" className="chip chip--amber">
                      {card.who}
                    </Text>
                    {'now' in card && (
                      <Text color="inherit" className="chip chip--now">
                        In progress
                      </Text>
                    )}
                  </HStack>
                </VStack>
              ))}
            </VStack>
          </VStack>
        ))}
      </VStack>
    </VStack>
  )
}

function Hero() {
  return (
    <VStack as="section" id="top" className="hero" gap={0}>
      <Container className="hero__grid">
        <VStack className="hero__text" gap={5}>
          <Heading color="inherit" level={1} className="hero__head">
            Cut through complexity. Deliver with confidence.
          </Heading>
          <Text as="p" type="large" color="inherit" className="lead">
            Agile and leadership coaching for teams who want clarity, not theatre.
          </Text>
          <HStack gap={3} wrap="wrap" className="actions">
            <Button variant="primary" size="lg" label="Book a meet & greet" href={bookHref} />
            <Button variant="secondary" size="lg" label="See what we do" href="#capabilities" />
          </HStack>
        </VStack>
        <Board />
      </Container>
    </VStack>
  )
}

function DiffSide({ label, lines, sign }: { label: string; lines: string[]; sign: '−' | '+' }) {
  return (
    <VStack className="diff__side" gap={0}>
      <Text color="inherit" className="diff__label">
        {label}
      </Text>
      <VStack as="ul" gap={0}>
        {lines.map((line) => (
          <HStack
            as="li"
            key={line}
            className={`diff__row ${sign === '+' ? 'diff__row--plus' : 'diff__row--minus'}`}
            gap={3}
          >
            <Text color="inherit" className="measured diff__sign" aria-hidden="true">
              {sign}
            </Text>
            <Text color="inherit">{line}</Text>
          </HStack>
        ))}
      </VStack>
    </VStack>
  )
}

function Problem() {
  return (
    <VStack as="section" className="band band--deep" gap={0}>
      <Container>
        <VStack className="head-split" gap={0}>
          <Heading color="inherit" level={2}>
            Green on the dashboard. Fragile underneath.
          </Heading>
          <Text as="p" type="large" color="inherit" className="lead">
            A busy sprint board can hide a team running on heroics.
          </Text>
        </VStack>
        <HStack className="diff" gap={0}>
          <DiffSide label="What the dashboard says" lines={looksLike} sign="−" />
          <DiffSide label="What is actually happening" lines={actuallyIs} sign="+" />
        </HStack>
      </Container>
    </VStack>
  )
}

function Capabilities() {
  return (
    <VStack as="section" id="capabilities" className="section" gap={0}>
      <Container>
        <VStack className="head-split" gap={0}>
          <Heading color="inherit" level={2}>
            Six ways we help
          </Heading>
          <Text as="p" type="large" color="inherit" className="lead">
            Sprint board to boardroom, across federal, healthcare and regulated work.
          </Text>
        </VStack>
        <VStack as="ul" className="panels" gap={0}>
          {capabilities.map((c) => (
            <VStack as="li" key={c.title} className="panel" gap={3}>
              <Heading color="inherit" level={3}>
                {c.title}
              </Heading>
              <Text as="p" color="inherit">
                {c.line}
              </Text>
            </VStack>
          ))}
        </VStack>
      </Container>
    </VStack>
  )
}

function Process() {
  const [active, setActive] = useState(stages[0].id)
  const index = stages.findIndex((s) => s.id === active)
  const stage = stages[index]
  return (
    <VStack as="section" id="process" className="section section--tight" gap={0}>
      <Container className="process">
        <VStack className="process__text" gap={5}>
          <Heading color="inherit" level={2}>
            How an engagement runs
          </Heading>
          <Text as="p" type="large" color="inherit" className="lead">
            Four stages, start to finish.
          </Text>
          <VStack as="ol" className="stage-list" gap={0}>
            {stages.map((s, i) => (
              <VStack as="li" key={s.id} className="stage-list__item" gap={1}>
                <Heading color="inherit" level={3}>
                  {i + 1}. {s.name}
                </Heading>
                <Text as="p" color="inherit">
                  {s.line}
                </Text>
              </VStack>
            ))}
          </VStack>
          <SegmentedControl label="Engagement stage" value={active} onChange={setActive}>
            {stages.map((s) => (
              <SegmentedControlItem key={s.id} value={s.id} label={s.name} />
            ))}
          </SegmentedControl>
        </VStack>
        <VStack className="stage-card" gap={4} aria-live="polite">
          <Text color="inherit" className="stage-card__step">
            Stage {index + 1} of {stages.length}
          </Text>
          <Heading color="inherit" level={3} className="stage-card__name">
            {stage.name}
          </Heading>
          <Text as="p" type="large" color="inherit" className="stage-card__line">
            {stage.line}
          </Text>
          <HStack as="ol" className="track" gap={2} aria-hidden="true">
            {stages.map((s, i) => (
              <HStack as="li" key={s.id} className={`track__seg${i <= index ? ' track__seg--done' : ''}`} gap={0}>
                {null}
              </HStack>
            ))}
          </HStack>
        </VStack>
      </Container>
    </VStack>
  )
}

function Arc() {
  return (
    <VStack as="section" id="arc" className="section" gap={0}>
      <Container className="arc">
        <VStack className="arc__text" gap={4}>
          <Heading color="inherit" level={2}>
            Manager to leader, in three phases
          </Heading>
          <Text as="p" type="large" color="inherit" className="lead">
            Our flagship arc. Not a shortcut course that ends in burnout.
          </Text>
        </VStack>
        <VStack as="ol" className="trail" gap={0}>
          {arc.map((s, i) => (
            <VStack as="li" key={s.name} className="trail__entry" gap={2}>
              <Text color="inherit" className="trail__phase">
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

function Team() {
  return (
    <VStack as="section" id="team" className="section section--tight" gap={0}>
      <Container className="team">
        <VStack className="team__text" gap={5}>
          <Heading color="inherit" level={2}>
            Coaches first. Consultants by title.
          </Heading>
          <Text as="p" type="large" color="inherit" className="lead">
            Small enough to know your organization by name.
          </Text>
          <HStack as="ul" className="readings" gap={0}>
            {figures.map((f) => (
              <VStack as="li" key={f.value} className="reading" gap={2}>
                <Text color="inherit" className="reading__value">
                  {f.value}
                </Text>
                <Text color="inherit" className="reading__label">
                  {f.label}
                </Text>
              </VStack>
            ))}
          </HStack>
        </VStack>
        <VStack as="ul" className="people" gap={0}>
          {team.map((p) => (
            <VStack as="li" key={p.name} className="person" gap={2}>
              <HStack className="person__top" gap={3} vAlign="center" wrap="wrap">
                <Heading color="inherit" level={3}>
                  {p.name}
                </Heading>
                <Text color="inherit" className="chip chip--amber">
                  {p.role}
                </Text>
              </HStack>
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

function Book() {
  return (
    <VStack as="section" id="contact" className="band band--panel" gap={0}>
      <Container className="book">
        <VStack className="book__text" gap={4}>
          <Heading color="inherit" level={2} className="book__head">
            Renovate your culture.
          </Heading>
          <Text as="p" type="large" color="inherit" className="lead">
            Start with a factual, zero-pitch meet &amp; greet.
          </Text>
        </VStack>
        <VStack className="book__actions" gap={4}>
          <HStack gap={3} wrap="wrap">
            <Button variant="primary" size="lg" label={`Email ${contact.email}`} href={bookHref} />
            <Button variant="secondary" size="lg" label={`Call ${contact.phone}`} href={contact.phoneHref} />
          </HStack>
          <Text color="inherit" className="book__place">
            Based in {contact.place}
          </Text>
        </VStack>
      </Container>
    </VStack>
  )
}

function Footer() {
  return (
    <VStack as="footer" className="footer" gap={0}>
      <Container className="footer__inner">
        <HStack className="footer__top" gap={6} wrap="wrap">
          <VStack gap={2}>
            <Text color="inherit" className="footer__mark" aria-hidden="true">
              <Squared base="VTC" />
            </Text>
            <Text as="p" color="inherit" className="footer__motto">
              Get less wrong, daily.
            </Text>
          </VStack>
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
        </HStack>
        <Text as="p" color="inherit" className="footer__legal">
          © 2026 Communication and Collaboration, LLC. Made in RVA.
        </Text>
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
        <Problem />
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
