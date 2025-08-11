import { client } from './sanity.client'
import type { Person, Group } from '@/types/sanity'

// Fetch all people
export async function getAllPeople(): Promise<Person[]> {
  const query = `*[_type == "people"] | order(name asc) {
    _id,
    _type,
    name,
    slug,
    text,
    image,
    group->{
      _id,
      _type,
      title,
      slug
    },
    position,
    company,
    companyUrl,
    linkedin,
    email
  }`
  
  return client.fetch(query)
}

// Fetch people by group
export async function getPeopleByGroup(groupSlug: string): Promise<Person[]> {
  const query = `*[_type == "people" && group->slug.current == $groupSlug] | order(name asc) {
    _id,
    _type,
    name,
    slug,
    text,
    image,
    group->{
      _id,
      _type,
      title,
      slug
    },
    position,
    company,
    companyUrl,
    linkedin,
    email
  }`
  
  return client.fetch(query, { groupSlug })
}

// Fetch all groups
export async function getAllGroups(): Promise<Group[]> {
  const query = `*[_type == "group"] | order(title asc) {
    _id,
    _type,
    title,
    slug
  }`
  
  return client.fetch(query)
}

// Fetch single person by slug
export async function getPersonBySlug(slug: string): Promise<Person | null> {
  const query = `*[_type == "people" && slug.current == $slug][0] {
    _id,
    _type,
    name,
    slug,
    text,
    image,
    group->{
      _id,
      _type,
      title,
      slug
    },
    position,
    company,
    companyUrl,
    linkedin,
    email
  }`
  
  return client.fetch(query, { slug })
}
