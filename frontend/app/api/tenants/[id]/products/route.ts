import { NextRequest, NextResponse } from 'next/server'
import { getUserFromRequest } from '@/lib/db/auth'
import { prisma } from '@/lib/db/prisma'

// GET all products for tenant
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { searchParams } = new URL(request.url)
    const isPublic = searchParams.get('public') === 'true'

    const where: any = { tenantId: params.id }
    if (isPublic) {
      where.isActive = true
    }

    const products = await prisma.product.findMany({
      where,
      include: { category: true },
      orderBy: { createdAt: 'desc' },
    })

    return NextResponse.json(products)
  } catch (error) {
    console.error('Get products error:', error)
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 })
  }
}

// POST create product
export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const user = getUserFromRequest(request)
    if (!user) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 })
    }

    // Verify tenant ownership
    const tenant = await prisma.tenant.findFirst({
      where: { id: params.id, ownerId: user.sub },
    })

    if (!tenant) {
      return NextResponse.json({ message: 'Tenant not found' }, { status: 404 })
    }

    const body = await request.json()

    // Check slug uniqueness
    const existingProduct = await prisma.product.findUnique({
      where: {
        tenantId_slug: {
          tenantId: params.id,
          slug: body.slug,
        },
      },
    })

    if (existingProduct) {
      return NextResponse.json(
        { message: 'Product slug already exists' },
        { status: 409 }
      )
    }

    const product = await prisma.product.create({
      data: {
        ...body,
        tenantId: params.id,
      },
      include: { category: true },
    })

    return NextResponse.json(product)
  } catch (error) {
    console.error('Create product error:', error)
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 })
  }
}
