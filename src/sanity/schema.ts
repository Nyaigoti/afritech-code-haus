import { type SchemaTypeDefinition } from 'sanity'
import { newsType } from './schemaTypes/newsType'
import { projectType } from './schemaTypes/projectType'
import { partnerType } from './schemaTypes/partnerType'
import { statsType } from './schemaTypes/statsType'
import { galleryType } from './schemaTypes/galleryType'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [newsType, projectType, partnerType, statsType, galleryType],
}
