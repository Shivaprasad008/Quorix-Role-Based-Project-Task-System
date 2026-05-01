const { PrismaClient } = require('@prisma/client')
const bcrypt = require('bcryptjs')

const prisma = new PrismaClient()

async function main() {
  const hashedPassword = await bcrypt.hash('password123', 10)

  // Create Admin
  const admin = await prisma.user.upsert({
    where: { email: 'admin@vortex.com' },
    update: {},
    create: {
      email: 'admin@vortex.com',
      name: 'Admin User',
      password: hashedPassword,
      role: 'ADMIN',
    },
  })

  // Create Member
  const member = await prisma.user.upsert({
    where: { email: 'member@vortex.com' },
    update: {},
    create: {
      email: 'member@vortex.com',
      name: 'John Member',
      password: hashedPassword,
      role: 'MEMBER',
    },
  })

  // Create Project
  const project = await prisma.project.create({
    data: {
      name: 'Project Phoenix',
      description: 'Revamping the core infrastructure for higher scalability.',
      ownerId: admin.id,
    }
  })

  // Create Tasks
  await prisma.task.createMany({
    data: [
      {
        title: 'Database Schema Design',
        description: 'Design the initial SQL schema for the project.',
        status: 'DONE',
        priority: 'HIGH',
        projectId: project.id,
        assigneeId: admin.id,
      },
      {
        title: 'Frontend API Integration',
        description: 'Connect the new React components to the backend.',
        status: 'IN_PROGRESS',
        priority: 'MEDIUM',
        projectId: project.id,
        assigneeId: member.id,
      },
      {
        title: 'Security Audit',
        description: 'Perform a full security sweep of the application.',
        status: 'TODO',
        priority: 'HIGH',
        projectId: project.id,
        assigneeId: admin.id,
      }
    ]
  })

  console.log('Seed data created successfully')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
