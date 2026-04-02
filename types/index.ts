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
    success: boolean;
    shortUrl: string;
    slug: string;
    originalUrl: string;
    message?: string;
  }
  
  export interface ApiError {
    error: string;
  }