import { NextRequest, NextResponse } from 'next/server'
import { exec } from 'child_process'
import { promisify } from 'util'

const execAsync = promisify(exec)

// This endpoint runs database migrations
// Visit this URL once after deployment to set up the database
export async function GET(request: NextRequest) {
  try {
    // Check if already set up by trying to query the database
    const { PrismaClient } = await import('@prisma/client')
    const prisma = new PrismaClient()

    try {
      // Try to count users - if this works, DB is already set up
      await prisma.user.count()
      return NextResponse.json({
        success: true,
        message: 'Database is already set up and working!',
        alreadySetup: true,
      })
    } catch (error: any) {
      // If error contains "does not exist", we need to run migrations
      if (error.message?.includes('does not exist')) {
        console.log('Running database migrations...')

        try {
          // Run Prisma migrations
          const { stdout, stderr } = await execAsync('npx prisma migrate deploy')

          console.log('Migration output:', stdout)
          if (stderr) console.error('Migration stderr:', stderr)

          return NextResponse.json({
            success: true,
            message: 'Database setup completed successfully!',
            output: stdout,
          })
        } catch (migrationError: any) {
          console.error('Migration failed:', migrationError)
          return NextResponse.json(
            {
              success: false,
              message: 'Migration failed',
              error: migrationError.message,
            },
            { status: 500 }
          )
        }
      }

      // Some other database error
      throw error
    } finally {
      await prisma.$disconnect()
    }
  } catch (error: any) {
    console.error('Setup error:', error)
    return NextResponse.json(
      {
        success: false,
        message: 'Database setup failed',
        error: error.message,
      },
      { status: 500 }
    )
  }
}
