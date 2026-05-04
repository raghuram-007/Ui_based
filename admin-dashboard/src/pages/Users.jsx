import { useState, useMemo } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  useReactTable,
  getCoreRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  getPaginationRowModel,
  flexRender,
} from "@tanstack/react-table";
import { toast } from "sonner";
import { fetchUsers, createUser, updateUser, deleteUser } from "../api/users";
import { useModalStore } from "../store/modalStore";
import { useAuthStore } from "../store/authStore";
import SkeletonTable from "../components/ui/SkeletonTable";
import Modal from "../components/ui/Modal";
import UserForm from "../components/ui/UserForm";

export default function Users() {
  const qc = useQueryClient();
  const modal = useModalStore();
  const user = useAuthStore((s) => s.user);
  const canEdit = ["Admin", "Editor"].includes(user?.role);
  const canDelete = user?.role === "Admin";

  const [globalFilter, setGlobalFilter] = useState("");
  const [rowSelection, setRowSelection] = useState({});
  const [sorting, setSorting] = useState([]);

  const {
    data = [],
    isLoading,
    error,
  } = useQuery({ queryKey: ["users"], queryFn: fetchUsers });

  // Mutations
  const addMutation = useMutation({
    mutationFn: createUser,
    onMutate: async (newUser) => {
      await qc.cancelQueries({ queryKey: ["users"] });
      const prev = qc.getQueryData(["users"]);
      qc.setQueryData(["users"], (old) => [
        ...old,
        { ...newUser, id: Date.now() },
      ]);
      return { prev };
    },
    onError: (_, __, ctx) => {
      qc.setQueryData(["users"], ctx.prev);
      toast.error("Failed to add user");
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["users"] });
      toast.success("User added!");
      modal.close();
    },
  });

  const editMutation = useMutation({
    mutationFn: updateUser,
    onMutate: async (updated) => {
      await qc.cancelQueries({ queryKey: ["users"] });
      const prev = qc.getQueryData(["users"]);
      qc.setQueryData(["users"], (old) =>
        old.map((u) => (u.id === updated.id ? { ...u, ...updated } : u)),
      );
      return { prev };
    },
    onError: (_, __, ctx) => {
      qc.setQueryData(["users"], ctx.prev);
      toast.error("Failed to update user");
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["users"] });
      toast.success("User updated!");
      modal.close();
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteUser,
    onMutate: async (id) => {
      await qc.cancelQueries({ queryKey: ["users"] });
      const prev = qc.getQueryData(["users"]);
      qc.setQueryData(["users"], (old) => old.filter((u) => u.id !== id));
      return { prev };
    },
    onError: (_, __, ctx) => {
      qc.setQueryData(["users"], ctx.prev);
      toast.error("Failed to delete user");
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["users"] });
      toast.success("User deleted!");
      modal.close();
    },
  });

  // Export CSV
  const exportCSV = () => {
    const rows = data.map(
      (u) => `${u.id},${u.name},${u.email},${u.company.name}`,
    );
    const csv = ["ID,Name,Email,Company", ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "users.csv";
    a.click();
    URL.revokeObjectURL(url);
    toast.success("CSV exported!");
  };

  const columns = useMemo(
    () => [
      {
        id: "select",
        header: ({ table }) => (
          <input
            type="checkbox"
            className="rounded"
            checked={table.getIsAllRowsSelected()}
            onChange={table.getToggleAllRowsSelectedHandler()}
          />
        ),
        cell: ({ row }) => (
          <input
            type="checkbox"
            className="rounded"
            checked={row.getIsSelected()}
            onChange={row.getToggleSelectedHandler()}
          />
        ),
        size: 40,
      },
      {
        accessorKey: "id",
        header: "ID",
        size: 60,
        cell: ({ getValue }) => (
          <span className="text-gray-400 font-mono text-xs">#{getValue()}</span>
        ),
      },
      {
        accessorKey: "name",
        header: "Name",
        cell: ({ getValue }) => (
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-full bg-indigo-100 text-indigo-600 text-xs font-semibold flex items-center justify-center flex-shrink-0">
              {getValue().charAt(0)}
            </div>
            <span className="font-medium text-gray-800">{getValue()}</span>
          </div>
        ),
      },
      {
        accessorKey: "email",
        header: "Email",
        cell: ({ getValue }) => (
          <span className="text-gray-500">{getValue()}</span>
        ),
      },
      {
        accessorKey: "company",
        header: "Company",
        cell: ({ getValue }) => (
          <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-gray-100 text-gray-600 text-xs font-medium">
            {getValue().name}
          </span>
        ),
      },
      ...(canEdit
        ? [
            {
              id: "actions",
              header: "Actions",
              cell: ({ row }) => (
                <div className="flex gap-2">
                  <button
                    onClick={() => modal.openEdit(row.original)}
                    className="px-3 py-1.5 text-xs font-bold rounded-lg bg-gradient-to-r from-indigo-100 to-indigo-50 text-indigo-700 hover:from-indigo-200 hover:to-indigo-100 transition-all duration-200 shadow-sm hover:shadow-md border border-indigo-200"
                  >
                    ✎ Edit
                  </button>
                  {canDelete && (
                    <button
                      onClick={() => modal.openDelete(row.original)}
                      className="px-3 py-1.5 text-xs font-bold rounded-lg bg-gradient-to-r from-red-100 to-red-50 text-red-700 hover:from-red-200 hover:to-red-100 transition-all duration-200 shadow-sm hover:shadow-md border border-red-200"
                    >
                      🗑 Delete
                    </button>
                  )}
                </div>
              ),
            },
          ]
        : []),
    ],
    [canEdit, canDelete, modal],
  );

  const table = useReactTable({
    data,
    columns,
    state: { globalFilter, rowSelection, sorting },
    onGlobalFilterChange: setGlobalFilter,
    onRowSelectionChange: setRowSelection,
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: { pagination: { pageSize: 7 } },
  });

  const selectedCount = Object.keys(rowSelection).length;

  if (error)
    return (
      <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-5 text-sm font-medium shadow-md">
        ⚠️ Error loading users. Please try again.
      </div>
    );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Users</h2>
          <p className="text-sm text-gray-500 mt-1 font-medium">
            {table.getFilteredRowModel().rows.length} users found
          </p>
        </div>
        <div className="flex items-center gap-3 flex-wrap">
          {selectedCount > 0 && (
            <span className="text-xs font-bold bg-gradient-to-r from-indigo-100 to-indigo-50 text-indigo-700 px-4 py-2 rounded-lg shadow-sm border border-indigo-200">
              {selectedCount} selected
            </span>
          )}
          <div className="relative">
            <span className="absolute inset-y-0 left-3 flex items-center text-gray-400 text-base">
              🔍
            </span>
            <input
              placeholder="Search users..."
              value={globalFilter}
              onChange={(e) => setGlobalFilter(e.target.value)}
              className="pl-10 pr-4 py-2.5 text-sm rounded-lg border border-gray-300 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all w-56 shadow-sm hover:shadow-md placeholder-gray-400"
            />
          </div>
          <button
            onClick={exportCSV}
            className="px-4 py-2.5 text-sm font-semibold rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100 transition-all duration-200 shadow-sm hover:shadow-md flex items-center gap-2 bg-white"
          >
            ⬇️ Export CSV
          </button>
          {canEdit && (
            <button
              onClick={modal.openAdd}
              className="px-4 py-2.5 text-sm font-bold rounded-lg bg-gradient-to-r from-indigo-500 to-indigo-600 text-white hover:from-indigo-600 hover:to-indigo-700 transition-all duration-200 shadow-md hover:shadow-lg flex items-center gap-2"
            >
              + Add User
            </button>
          )}
        </div>
      </div>

      {isLoading ? (
        <SkeletonTable />
      ) : (
        <>
          <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                {table.getHeaderGroups().map((hg) => (
                  <tr
                    key={hg.id}
                    className="bg-gray-50 border-b border-gray-200"
                  >
                    {hg.headers.map((header) => (
                      <th
                        key={header.id}
                        onClick={header.column.getToggleSortingHandler()}
                        className="text-left text-xs font-bold text-gray-600 uppercase tracking-wider px-5 py-4 cursor-pointer select-none hover:text-indigo-600 transition-colors duration-200"
                      >
                        <div className="flex items-center gap-2">
                          {flexRender(
                            header.column.columnDef.header,
                            header.getContext(),
                          )}
                          {{ asc: "↑", desc: "↓" }[
                            header.column.getIsSorted()
                          ] ?? ""}
                        </div>
                      </th>
                    ))}
                  </tr>
                ))}
              </thead>
              <tbody className="divide-y divide-gray-200">
                {table.getRowModel().rows.map((row) => (
                  <tr
                    key={row.id}
                    className="hover:bg-indigo-50/60 transition-all duration-150"
                  >
                    {row.getVisibleCells().map((cell) => (
                      <td key={cell.id} className="px-5 py-4 text-gray-700">
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext(),
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            {table.getFilteredRowModel().rows.length === 0 && (
              <div className="text-center py-12 text-gray-400 text-sm font-medium">
                No users found
              </div>
            )}
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-gray-500">
              Page {table.getState().pagination.pageIndex + 1} of{" "}
              {table.getPageCount()}
            </span>
            <div className="flex gap-2.5">
              <button
                onClick={() => table.previousPage()}
                disabled={!table.getCanPreviousPage()}
                className="px-4 py-2 text-xs font-semibold rounded-lg border border-gray-300 text-gray-700 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-100 transition-all duration-200 shadow-sm hover:shadow-md bg-white"
              >
                ← Prev
              </button>
              <button
                onClick={() => table.nextPage()}
                disabled={!table.getCanNextPage()}
                className="px-4 py-2 text-xs font-semibold rounded-lg border border-gray-300 text-gray-700 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-100 transition-all duration-200 shadow-sm hover:shadow-md bg-white"
              >
                Next →
              </button>
            </div>
          </div>
        </>
      )}

      {/* Add/Edit Modal */}
      <Modal
        isOpen={modal.isOpen && modal.mode !== "delete"}
        onClose={modal.close}
        title={modal.mode === "add" ? "Add New User" : "Edit User"}
      >
        <UserForm
          defaultValues={modal.selectedUser}
          onSubmit={(values) =>
            modal.mode === "add"
              ? addMutation.mutate(values)
              : editMutation.mutate({ ...values, id: modal.selectedUser.id })
          }
          loading={addMutation.isPending || editMutation.isPending}
        />
      </Modal>

      {/* Delete Confirm Modal */}
      <Modal
        isOpen={modal.isOpen && modal.mode === "delete"}
        onClose={modal.close}
        title="Delete User"
      >
        <p className="text-sm text-gray-500 mb-5">
          Are you sure you want to delete{" "}
          <span className="font-semibold text-gray-800">
            {modal.selectedUser?.name}
          </span>
          ? This action cannot be undone.
        </p>
        <div className="flex gap-3 justify-end">
          <button
            onClick={modal.close}
            className="px-4 py-2 text-sm rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={() => deleteMutation.mutate(modal.selectedUser.id)}
            disabled={deleteMutation.isPending}
            className="px-4 py-2 text-sm font-semibold rounded-xl bg-red-500 text-white hover:bg-red-600 transition-colors disabled:opacity-60"
          >
            {deleteMutation.isPending ? "Deleting..." : "Delete"}
          </button>
        </div>
      </Modal>
    </div>
  );
}
