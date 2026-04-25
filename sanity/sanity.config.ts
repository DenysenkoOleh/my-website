import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { visionTool } from '@sanity/vision'
import { workItem } from './schemas/workItem'
import { journalPost } from './schemas/journalPost'

export default defineConfig({
  name: 'techno-vikings',
  title: 'Techno Vikings',
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET ?? 'production',
  plugins: [structureTool(), visionTool()],
  schema: { types: [workItem, journalPost] },
})
