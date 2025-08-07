'use client'

import React, { useState } from 'react'
import { User } from '@/types/user'

type Props = {
  users: User[]
}

const UserList = ({ users }: Props) => {
  const [selectedUser, setSelectedUser] = useState<User | null>(null)

  if (users.length === 0) {
    return <p className="text-gray-600 text-center">No users found.</p>
  }

  return (
    <div className="flex flex-col md:flex-row gap-6">
      <div className="w-full md:w-1/3 space-y-4">
        {users.map((user) => (
          <button
            key={user.id}
            className={`w-full bg-white border ${
              selectedUser?.id === user.id
                ? 'border-blue-500 bg-blue-50'
                : 'border-gray-300'
            } text-left p-4 rounded-lg shadow hover:bg-blue-100 transition-all duration-300`}
            onClick={() => setSelectedUser(user)}
          >
            <h2 className="text-lg font-semibold text-gray-800 truncate">
              {user.name}
            </h2>
            <p className="text-sm text-gray-600 truncate">📧 {user.email}</p>
            <p className="text-sm text-gray-600 truncate">📞 {user.phone}</p>
          </button>
        ))}
      </div>

      <div className="w-full md:w-2/3">
        {selectedUser ? (
          <div className="bg-white border border-gray-200 rounded-lg p-6 shadow transition-all duration-500">
            <h2 className="text-2xl font-bold text-blue-600 mb-2">
              {selectedUser.name}
            </h2>
            <p className="text-gray-700 mb-1">
              📧 <strong>Email:</strong> {selectedUser.email}
            </p>
            <p className="text-gray-700 mb-1">
              📞 <strong>Phone:</strong> {selectedUser.phone}
            </p>
            <p className="text-gray-700 mb-1">
              🌐 <strong>Website:</strong> {selectedUser.website}
            </p>
            <p className="text-gray-700 mb-1">
              🏠 <strong>Address:</strong>{' '}
              {selectedUser.address.street}, {selectedUser.address.city},{' '}
              {selectedUser.address.zipcode}
            </p>
            <p className="text-gray-700">
              🏢 <strong>Company:</strong> {selectedUser.company.name}
            </p>

            <button
              onClick={() => setSelectedUser(null)}
              className="mt-4 px-4 py-2 bg-red-500 hover:bg-red-600 text-white text-sm rounded"
            >
              Close Details
            </button>
          </div>
        ) : (
          <div className="text-gray-500 text-center py-12">
            👈 Click a user to view their details
          </div>
        )}
      </div>
    </div>
  )
}

export default UserList