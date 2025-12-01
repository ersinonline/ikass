import { NextRequest, NextResponse } from 'next/server'
import { getUserFromRequest } from '@/lib/db/auth'
import { prisma } from '@/lib/db/prisma'

// GET tenant by ID
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const user = getUserFromRequest(request)
    if (!user) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 })
    }

    const tenant = await prisma.tenant.findFirst({
      where: {
        id: params.id,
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
        _count: {
          select: {
            products: true,
            categories: true,
            orders: true,
            customers: true,
          },
        },
      },
    })

    if (!tenant) {
      return NextResponse.json({ message: 'Tenant not found' }, { status: 404 })
    }

    return NextResponse.json(tenant)
  } catch (error) {
    console.error('Get tenant error:', error)
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 })
  }
}

// PATCH update tenant
export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const user = getUserFromRequest(request)
    if (!user) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()

    // Verify ownership
    const existingTenant = await prisma.tenant.findFirst({
      where: {
        id: params.id,
        ownerId: user.sub,
      },
    })

    if (!existingTenant) {
      return NextResponse.json({ message: 'Tenant not found' }, { status: 404 })
    }

    const tenant = await prisma.tenant.update({
      where: { id: params.id },
      data: body,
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
    console.error('Update tenant error:', error)
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 })
  }
}

// DELETE tenant
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const user = getUserFromRequest(request)
    if (!user) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 })
    }

    // Verify ownership
    const existingTenant = await prisma.tenant.findFirst({
      where: {
        id: params.id,
        ownerId: user.sub,
      },
    })

    if (!existingTenant) {
      return NextResponse.json({ message: 'Tenant not found' }, { status: 404 })
    }

    await prisma.tenant.delete({
      where: { id: params.id },
    })

    return NextResponse.json({ message: 'Tenant deleted successfully' })
  } catch (error) {
    console.error('Delete tenant error:', error)
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 })
  }
}
