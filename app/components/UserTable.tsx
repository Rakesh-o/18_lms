"use client"

import { useState } from "react"
import UserRow from "./UserRow"
import { users } from "../lib/users"

export default function UserTable() {
  const [search, setSearch] = useState("")

  const filteredUsers = users.filter((user) => {
    const value = search.toLowerCase()
    return (
      user.name.toLowerCase().includes(value) ||
      user.email.toLowerCase().includes(value) ||
      user.role.toLowerCase().includes(value)
    )
  })

  return (
    <div className="bg-white rounded-lg shadow border border-gray-200">
      {/* Search + Add User */}
      <div className="flex justify-between items-center p-4">
        <input
          type="text"
          placeholder="Search users..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="h-10
    w-64
    rounded-md
    border border-gray-300
    bg-white
    px-3
    text-sm
    text-gray-700
    placeholder-gray-400
    outline-none
    focus:border-blue-500
    focus:ring-1
    focus:ring-blue-500"
        />

        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium">
          Add User
        </button>
      </div>

      {/* Table */}
      <table className="w-full text-left">
        <thead className="bg-gray-50 text-sm text-gray-700 border-t border-b">
          <tr>
            <th className="px-4 py-3">Name</th>
            <th className="px-4 py-3">Email</th>
            <th className="px-4 py-3">Role</th>
            <th className="px-4 py-3">Status</th>
            <th className="px-4 py-3 text-center">Action</th>
          </tr>
        </thead>

        <tbody>
          {filteredUsers.length > 0 ? (
            filteredUsers.map((user) => (
              <UserRow key={user.id} user={user} />
            ))
          ) : (
            <tr>
              <td
                colSpan={5}
                className="text-center py-6 text-sm text-gray-500"
              >
                No users found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}
