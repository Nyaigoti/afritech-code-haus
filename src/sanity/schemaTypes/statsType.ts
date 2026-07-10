export const statsType = {
  name: 'stats',
  title: 'Impact Statistics',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Statistic Title',
      type: 'string',
      description: 'e.g., "Trees Planted" or "Learners Reached"',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'value',
      title: 'Value',
      type: 'string',
      description: 'e.g., "10k+" or "500+"',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          { title: 'General Impact', value: 'general' },
          { title: 'Tree Planting CSR', value: 'csr' },
        ],
      },
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'order',
      title: 'Display Order',
      type: 'number',
    },
  ],
  orderings: [
    {
      title: 'Display Order',
      name: 'displayOrderAsc',
      by: [{ field: 'order', direction: 'asc' }],
    },
  ],
}
