export const partnerType = {
  name: 'partner',
  title: 'Partners & Sponsors',
  type: 'document',
  fields: [
    {
      name: 'name',
      title: 'Partner Name',
      type: 'string',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          { title: 'Schools & Universities', value: 'education' },
          { title: 'Government & NGOs', value: 'ngo' },
          { title: 'Corporates & Sponsors', value: 'corporate' },
        ],
      },
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'logo',
      title: 'Logo',
      type: 'image',
      options: {
        hotspot: true,
      },
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'website',
      title: 'Website URL',
      type: 'url',
    },
  ],
}
