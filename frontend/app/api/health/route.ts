import { NextRequest, NextResponse } from 'next/server'

// Health check endpoint to verify environment configuration
export async function GET(request: NextRequest) {
  const health = {
    status: 'ok',
    timestamp: new Date().toISOString(),
    environment: {
      DATABASE_URL: process.env.DATABASE_URL ? '✅ Set' : '❌ Missing',
      JWT_SECRET: process.env.JWT_SECRET ? '✅ Set' : '❌ Missing',
      JWT_REFRESH_SECRET: process.env.JWT_REFRESH_SECRET ? '✅ Set' : '❌ Missing',
      NODE_ENV: process.env.NODE_ENV,
    },
    databaseConnection: {
      host: process.env.DATABASE_URL
        ? new URL(process.env.DATABASE_URL.replace('postgresql://', 'http://'))
            .hostname
        : 'Not configured',
      status: 'Not tested (use /api/setup to test)',
    },
  }

  // Check if all required env vars are set
  const allSet =
    process.env.DATABASE_URL &&
    process.env.JWT_SECRET &&
    process.env.JWT_REFRESH_SECRET

  if (!allSet) {
    return NextResponse.json(
      {
        ...health,
        warning: '⚠️ Some environment variables are missing. Check VERCEL_ENV.md',
      },
      { status: 200 }
    )
  }

  return NextResponse.json(health)
}
