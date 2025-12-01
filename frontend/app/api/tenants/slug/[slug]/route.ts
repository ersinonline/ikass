import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db/prisma'

// GET tenant by slug (public)
export async function GET(
  request: NextRequest,
  { params }: { params: { slug: string } }
) {
  try {
    const tenant = await prisma.tenant.findUnique({
      where: { slug: params.slug },
      include: {
        _count: {
          select: {
            products: true,
            categories: true,
          },
        },
      },
    })

    if (!tenant) {
      return NextResponse.json({ message: 'Store not found' }, { status: 404 })
    }

    return NextResponse.json(tenant)
  } catch (error) {
    console.error('Get tenant by slug error:', error)
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 })
  }
}
