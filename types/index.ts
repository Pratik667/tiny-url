// types/index.ts
export interface Link {
    id: number;
    slug: string;
    originalUrl: string;
    clicks: number;
    createdAt: Date;
    updatedAt: Date;
  }
  
  export interface ShortenRequest {
    url: string;
    customSlug?: string;
  }
  
  export interface ShortenResponse {
    shortUrl: string;
    slug: string;
    originalUrl: string;
  }