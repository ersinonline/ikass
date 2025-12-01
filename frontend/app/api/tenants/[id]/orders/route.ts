import { NextRequest, NextResponse } from 'next/server'
import { getUserFromRequest } from '@/lib/db/auth'
import { prisma } from '@/lib/db/prisma'

// GET all orders for tenant
export async function GET(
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

    const orders = await prisma.order.findMany({
      where: { tenantId: params.id },
      include: {
        items: {
          include: { product: true },
        },
        customer: true,
      },
      orderBy: { createdAt: 'desc' },
    })

    return NextResponse.json(orders)
  } catch (error) {
    console.error('Get orders error:', error)
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 })
  }
}

// POST create order (public endpoint for customers)
export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json()
    const { customer, items, tax, shippingCost, shippingAddress, billingAddress, notes } = body

    // Validate
    if (!customer || !items || items.length === 0) {
      return NextResponse.json(
        { message: 'Customer and items are required' },
        { status: 400 }
      )
    }

    // Get or create customer
    let dbCustomer = await prisma.customer.findUnique({
      where: {
        tenantId_email: {
          tenantId: params.id,
          email: customer.email,
        },
      },
    })

    if (!dbCustomer) {
      dbCustomer = await prisma.customer.create({
        data: {
          ...customer,
          tenantId: params.id,
        },
      })
    }

    // Calculate totals
    let subtotal = 0
    const orderItems = []

    for (const item of items) {
      const product = await prisma.product.findFirst({
        where: { id: item.productId, tenantId: params.id },
      })

      if (!product) {
        return NextResponse.json(
          { message: `Product ${item.productId} not found` },
          { status: 404 }
        )
      }

      if (product.stock < item.quantity) {
        return NextResponse.json(
          { message: `Insufficient stock for ${product.name}` },
          { status: 400 }
        )
      }

      const itemTotal = Number(product.price) * item.quantity
      subtotal += itemTotal

      orderItems.push({
        productId: product.id,
        quantity: item.quantity,
        price: product.price,
        total: itemTotal,
      })
    }

    const total = subtotal + (tax || 0) + (shippingCost || 0)
    const orderNumber = `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`

    // Create order
    const order = await prisma.order.create({
      data: {
        orderNumber,
        tenantId: params.id,
        customerId: dbCustomer.id,
        subtotal,
        tax: tax || 0,
        shippingCost: shippingCost || 0,
        total,
        notes,
        shippingAddress,
        billingAddress,
        items: {
          create: orderItems,
        },
      },
      include: {
        items: { include: { product: true } },
        customer: true,
      },
    })

    // Update stock
    for (const item of items) {
      await prisma.product.update({
        where: { id: item.productId },
        data: { stock: { decrement: item.quantity } },
      })
    }

    return NextResponse.json(order)
  } catch (error) {
    console.error('Create order error:', error)
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 })
  }
}
