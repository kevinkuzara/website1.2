import { useState } from 'react'
import { Button } from '@astryxdesign/core/Button'
import { Heading } from '@astryxdesign/core/Heading'
import { HStack } from '@astryxdesign/core/HStack'
import { Link } from '@astryxdesign/core/Link'
import { SegmentedControl, SegmentedControlItem } from '@astryxdesign/core/SegmentedControl'
import { Text } from '@astryxdesign/core/Text'
import { VStack } from '@astryxdesign/core/VStack'
import {
  arc,
  bookHref,
  capabilities,
  contact,
  figures,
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
        <HStack as="nav" className="nav__links" gap={4} aria-label="Main">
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
          <HStack gap={4} wrap="wrap" className="actions">
            <Button variant="primary" size="lg" label="Book a meet & greet" href={bookHref} />
            <Button variant="secondary" size="lg" label="See what we do" href="#capabilities" />
          </HStack>
        </VStack>
        <VStack as="ul" className="pillars" gap={0} aria-label="What VTC² stands for">
          {pillars.map((p, i) => (
            <VStack as="li" key={p.letter} className={`tile tile--${p.tone} tile--${i}`} gap={2}>
              <Text color="inherit" className="tile__letter" aria-hidden="true">
                {p.letter === 'C²' ? <Squared base="C" /> : p.letter}
              </Text>
              <Text color="inherit" className="tile__name">{p.name}</Text>
            </VStack>
          ))}
          <Text color="inherit" className="tag tag--tagline">Where vision meets value</Text>
        </VStack>
      </Container>
    </VStack>
  )
}

function Problem() {
  return (
    <VStack as="section" className="band band--ink" gap={0}>
      <Container className="statement">
        <Heading color="inherit" level={2} className="statement__head">
          All-green reports can hide a team running on heroics.
        </Heading>
        <Text color="inherit" className="tag tag--lime statement__tag">One absence can stall the whole system</Text>
      </Container>
    </VStack>
  )
}

function Capabilities() {
  return (
    <VStack as="section" id="capabilities" className="section" gap={0}>
      <Container>
        <VStack className="head-split" gap={0}>
          <Heading color="inherit" level={2}>Six ways we help</Heading>
          <Text as="p" type="large" color="inherit" className="lead">
            Sprint board to boardroom, across federal, healthcare and regulated work.
          </Text>
        </VStack>
        <VStack as="ul" className="rows" gap={0}>
          {capabilities.map((c) => (
            <HStack as="li" key={c.title} className="row" gap={0}>
              <Heading color="inherit" level={3}>{c.title}</Heading>
              <Text as="p" color="inherit">{c.line}</Text>
            </HStack>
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
          <Heading color="inherit" level={2}>How an engagement runs</Heading>
          <Text as="p" type="large" color="inherit" className="lead">
            Four stages, start to finish.
          </Text>
          <VStack as="ol" className="stage-list" gap={4}>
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
          <SegmentedControl label="Engagement stage" value={active} onChange={setActive} size="lg">
            {stages.map((s) => (
              <SegmentedControlItem key={s.id} value={s.id} label={s.name} />
            ))}
          </SegmentedControl>
        </VStack>
        <VStack className="stage-card" gap={4} aria-live="polite" key={stage.id}>
          <Text color="inherit" className="stage-card__num" aria-hidden="true">
            {index + 1}
          </Text>
          <Heading color="inherit" level={3} className="stage-card__name">
            {stage.name}
          </Heading>
          <Text as="p" type="large" color="inherit">
            {stage.line}
          </Text>
        </VStack>
      </Container>
    </VStack>
  )
}

function Arc() {
  return (
    <VStack as="section" id="arc" className="band band--paper" gap={0}>
      <Container>
        <VStack className="head-block" gap={4}>
          <Heading color="inherit" level={2}>Manager to leader, in three phases</Heading>
          <Text as="p" type="large" color="inherit" className="lead">
            Our flagship arc. Not a shortcut course that ends in burnout.
          </Text>
        </VStack>
        <VStack as="ol" className="steps" gap={0}>
          {arc.map((s, i) => (
            <VStack as="li" key={s.name} className={`step step--${i}`} gap={3}>
              <Text color="inherit" className="step__num" aria-hidden="true">
                {i + 1}
              </Text>
              <Heading color="inherit" level={3}>{s.name}</Heading>
              <Text as="p" color="inherit">{s.line}</Text>
            </VStack>
          ))}
        </VStack>
      </Container>
    </VStack>
  )
}

function Team() {
  return (
    <VStack as="section" id="team" className="section" gap={0}>
      <Container className="team">
        <VStack className="team__text" gap={5}>
          <Heading color="inherit" level={2}>Coaches first. Consultants by title.</Heading>
          <Text as="p" type="large" color="inherit" className="lead">
            Small enough to know your organization by name.
          </Text>
          <HStack as="ul" className="figures" gap={5} wrap="wrap">
            {figures.map((f, i) => (
              <VStack as="li" key={f.value} className={`fig fig--${i}`} gap={1}>
                <Text color="inherit" className="fig__value">{f.value}</Text>
                <Text color="inherit" className="fig__label">{f.label}</Text>
              </VStack>
            ))}
          </HStack>
        </VStack>
        <VStack as="ul" className="people" gap={0}>
          {team.map((p, i) => (
            <VStack as="li" key={p.name} className={`person person--${i}`} gap={2}>
              <Heading color="inherit" level={3}>{p.name}</Heading>
              <Text color="inherit" className="person__role">{p.role}</Text>
              <Text as="p" color="inherit">{p.line}</Text>
            </VStack>
          ))}
        </VStack>
      </Container>
    </VStack>
  )
}

function Book() {
  return (
    <VStack as="section" id="contact" className="section section--close" gap={0}>
      <Container className="book">
        <VStack className="book__text" gap={4}>
          <Heading color="inherit" level={2} className="book__head">
            Renovate your culture.
          </Heading>
          <Text as="p" type="large" color="inherit" className="lead">
            Start with a factual, zero-pitch meet &amp; greet.
          </Text>
        </VStack>
        <VStack className="book__card" gap={5}>
          <Button variant="primary" size="lg" label={`Email ${contact.email}`} href={bookHref} />
          <Button variant="secondary" size="lg" label={`Call ${contact.phone}`} href={contact.phoneHref} />
          <Text color="inherit" className="book__place">Based in {contact.place}</Text>
        </VStack>
      </Container>
    </VStack>
  )
}

function Footer() {
  return (
    <VStack as="footer" className="footer" gap={0}>
      <Container className="footer__inner">
        <Text color="inherit" className="footer__mark" aria-hidden="true">
          <Squared base="VTC" />
        </Text>
        <Text as="p" color="inherit" className="footer__motto">
          Get less wrong, daily.
        </Text>
        <HStack className="footer__links" gap={5} wrap="wrap">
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
