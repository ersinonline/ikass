import { NextRequest, NextResponse } from 'next/server'
import { getUserFromRequest } from '@/lib/db/auth'
import { prisma } from '@/lib/db/prisma'

// GET all tenants for current user
export async function GET(request: NextRequest) {
  try {
    const user = getUserFromRequest(request)
    if (!user) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 })
    }

    const tenants = await prisma.tenant.findMany({
      where: { ownerId: user.sub },
      include: {
        _count: {
          select: {
            products: true,
            orders: true,
            customers: true,
          },
        },
      },
    })

    return NextResponse.json(tenants)
  } catch (error) {
    console.error('Get tenants error:', error)
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 })
  }
}

// POST create new tenant
export async function POST(request: NextRequest) {
  try {
    const user = getUserFromRequest(request)
    if (!user) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { name, slug, description, logo, domain, isActive, settings } = body

    if (!name || !slug) {
      return NextResponse.json(
        { message: 'Name and slug are required' },
        { status: 400 }
      )
    }

    // Check if slug already exists
    const existingTenant = await prisma.tenant.findUnique({
      where: { slug },
    })

    if (existingTenant) {
      return NextResponse.json(
        { message: 'Store slug already exists' },
        { status: 409 }
      )
    }

    // Check domain if provided
    if (domain) {
      const existingDomain = await prisma.tenant.findUnique({
        where: { domain },
      })

      if (existingDomain) {
        return NextResponse.json(
          { message: 'Domain already exists' },
          { status: 409 }
        )
      }
    }

    const tenant = await prisma.tenant.create({
      data: {
        name,
        slug,
        description,
        logo,
        domain,
        isActive,
        settings,
        ownerId: user.sub,
      },
      include: {
        owner: {
          select: {
            id: true,
            email: true,
            firstName: true,
            lastName: true,
          },
        },
      },
    })

    return NextResponse.json(tenant)
  } catch (error) {
    console.error('Create tenant error:', error)
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 })
  }
}
