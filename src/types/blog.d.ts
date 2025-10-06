/**
 * Blog and Content Types
 */

export interface BlogPost {
  _id: string
  _raw: {
    sourceFilePath: string
    sourceFileName: string
    sourceFileDir: string
    contentType: string
    flattenedPath: string
  }
  type: 'Blog'
  title: string
  publishedAt: string
  updatedAt?: string
  description: string
  image?: string
  isPublished: boolean
  author: string
  tags?: string[]
  url: string
  body: {
    raw: string
    code: string
  }
}

export interface BlogCategory {
  slug: string
  name: string
  count: number
}

export interface BlogTag {
  slug: string
  name: string
  count: number
}

export interface BlogAuthor {
  name: string
  image?: string
  bio?: string
  social?: {
    twitter?: string
    github?: string
    linkedin?: string
  }
}

export interface SiteMetadata {
  title: string
  author: string
  headerTitle: string
  description: string
  language: string
  theme: 'system' | 'light' | 'dark'
  siteUrl: string
  siteLogo: string
  socialBanner: string
  email: string
  github?: string
  twitter?: string
  facebook?: string
  youtube?: string
  linkedin?: string
  locale: string
}

export {}
