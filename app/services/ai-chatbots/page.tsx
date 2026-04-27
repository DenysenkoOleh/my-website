import type { Metadata } from 'next'
import ServicePage from '@/components/sections/ServicePage/ServicePage'

export const metadata: Metadata = {
  title: 'AI Chatbots — Techno Vikings',
  description: 'LLM-powered assistants trained on your content — from RAG pipelines to full platform integrations.',
  alternates: { canonical: 'https://thetechnovikings.com/services/ai-chatbots' },
}

export default function AiChatbots() {
  return (
    <ServicePage
      name="AI Chatbots"
      tagline="A team member that never sleeps and knows everything you've published."
      deliverables={[
        'RAG pipeline built on your content (docs, FAQs, product pages, PDFs)',
        'Custom system prompt engineered for your brand voice and safety guardrails',
        'Integration with your website, app, or internal tool',
        'Admin dashboard to review conversations and flag gaps',
        'Handoff training so your team can update the knowledge base',
      ]}
      steps={[
        { label: '1 week', title: 'Knowledge mapping', desc: "We audit your content, define what the bot should and shouldn't answer, and agree on tone." },
        { label: '2–4 weeks', title: 'Pipeline build', desc: 'Embedding, retrieval, prompt engineering, integration.' },
        { label: '1–2 weeks', title: 'Test & tune', desc: 'Red-team the bot, fix hallucination risks, deploy to production.' },
      ]}
      caseStudy={{
        domain: 'pochut-chut.org',
        description: 'Ukrainian NGO needed a Ukrainian-language FAQ bot for volunteers to reduce staff burden. Built on their existing documentation.',
        stat: '200+ queries/day',
        duration: '6 weeks',
        price: 'Full package',
      }}
      pricing="Starting from $1,500 CAD"
      faqs={[
        { q: 'What LLM do you use?', a: 'Typically Claude (Anthropic) or GPT-4o depending on your latency and cost requirements. You choose.' },
        { q: 'Does the bot make things up?', a: 'RAG grounds every answer in your documents. We test aggressively for hallucination before launch.' },
        { q: 'Who owns the data?', a: 'You do. We build on your infrastructure or hand over the full codebase at project end.' },
      ]}
    />
  )
}
