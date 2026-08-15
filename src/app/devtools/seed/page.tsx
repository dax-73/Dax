import React from 'react'
import { prisma } from '../../lib/prisma'

export default async function SeedPage() {
  // This page is only for developer convenience to run one-time seed in dev.
  // In production use prisma/seed.ts script instead.
  await prisma.$connect()
  const count = await prisma.admin.count()
  return (
    <div className="p-8">
      <h2 className="text-xl font-semibold">Seed</h2>
      <p>Admin count: {count}</p>
    </div>
  )
}
