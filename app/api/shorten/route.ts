// app/api/shorten/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { PrismaClientKnownRequestError } from '@prisma/client';
import { z } from 'zod';
import { generateSlug, isValidUrl } from '@/lib/url-shortener';
import prisma from '@/lib/prisma';

const shortenSchema = z.object({
  url: z.string().min(5, "URL must be at least 5 characters"),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { url } = shortenSchema.parse(body);

    if (!isValidUrl(url)) {
      return NextResponse.json({ error: "Please enter a valid URL" }, { status: 400 });
    }

    const originalUrl = url.startsWith('http') ? url : `https://${url}`;

    // Create directly; on rare slug collision (P2002), retry — fewer round trips than findUnique + create
    let newLink = null;
    for (let attempt = 0; attempt < 8; attempt++) {
      const slug = generateSlug(7);
      try {
        newLink = await prisma.link.create({
          data: { slug, originalUrl },
        });
        break;
      } catch (e) {
        if (e instanceof PrismaClientKnownRequestError && e.code === 'P2002') {
          continue;
        }
        throw e;
      }
    }

    if (!newLink) {
      return NextResponse.json({ error: "Please try again" }, { status: 500 });
    }

    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
    const shortUrl = `${baseUrl}/${newLink.slug}`;

    return NextResponse.json({
      success: true,
      shortUrl,
      slug: newLink.slug,
      originalUrl: newLink.originalUrl,
    });

  } catch (error) {
    console.error(error);

    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}