import { defineField, defineType } from 'sanity'

export const workItem = defineType({
  name: 'workItem',
  title: 'Work Item',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Title', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'slug', title: 'Slug', type: 'slug', options: { source: 'title' }, validation: (r) => r.required() }),
    defineField({ name: 'year', title: 'Year', type: 'number', validation: (r) => r.required().min(2000).max(2100) }),
    defineField({ name: 'category', title: 'Category', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'stat', title: 'Key Stat', type: 'string', description: 'e.g. +218% conversion or 0.8s LCP' }),
    defineField({
      name: 'accentColor',
      title: 'Accent Color',
      type: 'string',
      options: { list: ['rune', 'ember', 'electric'] },
      initialValue: 'rune',
      validation: (r) => r.required(),
    }),
    defineField({ name: 'featured', title: 'Featured (large 16:9 tile)', type: 'boolean', initialValue: false }),
    defineField({ name: 'sortOrder', title: 'Sort Order', type: 'number', initialValue: 0 }),
    defineField({ name: 'url', title: 'Live Site URL', type: 'url' }),
    defineField({
      name: 'image',
      title: 'Screenshot',
      type: 'image',
      options: { hotspot: true },
    }),
  ],
  preview: {
    select: { title: 'title', subtitle: 'category' },
  },
})
