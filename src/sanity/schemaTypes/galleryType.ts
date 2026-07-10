export const galleryType = {
  name: 'gallery',
  title: 'Gallery Images',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
      description: 'A brief description of the image',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'image',
      title: 'Image',
      type: 'image',
      options: {
        hotspot: true,
      },
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          { title: 'Tree Planting CSR', value: 'csr' },
          { title: 'Young Innovators', value: 'innovators' },
          { title: 'Summit', value: 'summit' },
          { title: 'General', value: 'general' },
        ],
      },
      validation: (Rule: any) => Rule.required(),
    },
  ],
}
