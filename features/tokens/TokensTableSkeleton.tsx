"use client";

export default function TokensTableSkeleton() {
  return (
    <div className="p-4 animate-pulse">
      <h2 className="h-6 w-48 bg-gray-200 rounded mb-4"></h2>

      <table className="w-full border border-gray-300">
        <thead>
          <tr className="bg-gray-100">
            <th className="border px-4 py-2">
              <div className="h-4 bg-gray-200 rounded w-20"></div>
            </th>
            <th className="border px-4 py-2">
              <div className="h-4 bg-gray-200 rounded w-20"></div>
            </th>
            <th className="border px-4 py-2">
              <div className="h-4 bg-gray-200 rounded w-20"></div>
            </th>
          </tr>
        </thead>

        <tbody>
          {[1, 2, 3].map((row) => (
            <tr key={row}>
              <td className="border px-4 py-2">
                <div className="h-4 bg-gray-200 rounded w-32"></div>
              </td>
              <td className="border px-4 py-2">
                <div className="h-4 bg-gray-200 rounded w-16"></div>
              </td>
              <td className="border px-4 py-2">
                <div className="h-4 bg-gray-200 rounded w-24"></div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
