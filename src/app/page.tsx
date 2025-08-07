'use client'

import React, { useEffect, useState } from 'react'
import UserList from '@/components'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { User } from '@/types/user'


export default function Home() {
  const [users, setUsers] = useState<User[]>([])
  const [search, setSearch] = useState('')
  const [sortAsc, setSortAsc] = useState(false)

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await fetch('https://jsonplaceholder.typicode.com/users')
        const data: User[] = await res.json()
        setUsers(data)
      } catch (err) {
        console.error('Error fetching users:', err)
      }
    }
    fetchUsers()
  }, [])

  const filteredUsers = users
    .filter((user) =>
      user.name.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      if (!sortAsc) return 0
      return a.name.localeCompare(b.name)
    })

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 px-4 py-10">
      <div className="max-w-5xl mx-auto ">
        <h1 className="text-4xl font-extrabold text-center text-blue-800 mb-10">
          User Directory
        </h1>

        <div className="flex flex-col md:flex-row items-center gap-4 mb-8">
          <Input
            type="text"
            placeholder="Search users by name..."
            className="flex-1 p-2 rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-black dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <Button
            className="w-full md:w-auto px-5 py-2.5 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 hover:scale-105 active:scale-100 transition-transform duration-300 shadow-md"
            onClick={() => setSortAsc((prev) => !prev)}
          >
            {sortAsc ? 'Unsort' : 'Sort'}
          </Button>
        </div>

        <UserList users={filteredUsers} />
      </div>
    </main>
  )
}