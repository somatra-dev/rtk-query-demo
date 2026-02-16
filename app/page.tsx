"use client";

import { useGetUsersQuery } from "@/lib/services/usersApi";

export default function Home() {
  const { data: users, error, isLoading, isFetching, refetch } = useGetUsersQuery();

  const hasError = Boolean(error);

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      <div className="mx-auto flex w-full max-w-4xl flex-col gap-6 px-6 py-12">
        <h1 className="text-3xl font-semibold tracking-tight">
          RTK Query: GET /users
        </h1>
        <p className="text-zinc-300">
          Endpoint: <code>https://api.escuelajs.co/api/v1/users</code>
        </p>
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="rounded-lg bg-cyan-400 px-4 py-2 font-medium text-cyan-950 hover:bg-cyan-300"
            onClick={() => refetch()}
          >
            Refetch
          </button>
          {isFetching ? (
            <span className="text-sm text-zinc-400">Refreshing...</span>
          ) : null}
        </div>

        {isLoading ? (
          <p className="text-zinc-300">Loading users...</p>
        ) : null}

        {hasError ? (
          <p className="rounded-lg border border-red-500/40 bg-red-500/10 p-4 text-red-200">
            Failed to load users.
          </p>
        ) : null}

        {!isLoading && !hasError ? (
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {users?.slice(0, 12).map((user) => (
              <li
                key={user.id}
                className="rounded-xl border border-zinc-700 bg-zinc-900 p-4"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="h-12 w-12 rounded-full object-cover"
                  />
                  <div className="min-w-0">
                    <p className="truncate font-semibold">{user.name}</p>
                    <p className="truncate text-sm text-zinc-400">{user.email}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </main>
  );
}
