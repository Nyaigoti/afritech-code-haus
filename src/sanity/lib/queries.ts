import { groq } from 'next-sanity'

export const getNewsQuery = groq`*[_type == "news"] | order(publishedAt desc) {
  _id,
  title,
  slug,
  publishedAt,
  excerpt,
  "imageUrl": mainImage.asset->url
}`

export const getFeaturedProjectsQuery = groq`*[_type == "project" && category == "client"] | order(_createdAt desc) {
  _id,
  title,
  description,
  technologies,
  "imageUrl": image.asset->url
}`

export const getStudentProjectsQuery = groq`*[_type == "project" && category == "student"] | order(_createdAt desc) {
  _id,
  title,
  description,
  technologies,
  "imageUrl": image.asset->url
}`

export const getPartnersQuery = (category?: string) => {
  if (category) {
    return groq`*[_type == "partner" && category == "${category}"] | order(name asc) {
      _id,
      name,
      website,
      "logoUrl": logo.asset->url
    }`
  }
  return groq`*[_type == "partner"] | order(name asc) {
    _id,
    name,
    category,
    website,
    "logoUrl": logo.asset->url
  }`
}

export const getStatsQuery = (category?: string) => {
  if (category) {
    return groq`*[_type == "stats" && category == "${category}"] | order(order asc) {
      _id,
      title,
      value
    }`
  }
  return groq`*[_type == "stats"] | order(order asc) {
    _id,
    title,
    value,
    category
  }`
}

export const getGalleryQuery = (category?: string) => {
  if (category) {
    return groq`*[_type == "gallery" && category == "${category}"] | order(_createdAt desc) {
      _id,
      title,
      "imageUrl": image.asset->url,
      "metadata": image.asset->metadata
    }`
  }
  return groq`*[_type == "gallery"] | order(_createdAt desc) {
    _id,
    title,
    category,
    "imageUrl": image.asset->url,
    "metadata": image.asset->metadata
  }`
}
