'use client';

import { useGetMeQuery } from '@/services/auth-api';

export default function UserProfile() {
  const { data: user, isLoading, isError } = useGetMeQuery();

  if (isLoading) {
    return <p className="text-sm text-gray-500">Loading profile…</p>;
  }

  if (isError || !user) {
    return <p className="text-sm text-red-500">Failed to load profile.</p>;
  }

  return (
    <dl className="grid gap-3 rounded-lg border border-gray-200 bg-white p-4 text-sm">
      <div>
        <dt className="text-gray-500">Name</dt>
        <dd className="font-medium text-gray-900">{user.name}</dd>
      </div>
      <div>
        <dt className="text-gray-500">Email</dt>
        <dd className="font-medium text-gray-900">{user.email}</dd>
      </div>
      <div>
        <dt className="text-gray-500">Role</dt>
        <dd className="font-medium text-gray-900">{user.role}</dd>
      </div>
      <div>
        <dt className="text-gray-500">Status</dt>
        <dd className="font-medium text-gray-900">{user.status}</dd>
      </div>
    </dl>
  );
}
