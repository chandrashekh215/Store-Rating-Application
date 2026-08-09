import React from 'react';
import { ArrowUpDown, ArrowUp, ArrowDown, ChevronLeft, ChevronRight } from 'lucide-react';

const DataTable = ({ columns, data = [], pagination, sorting, loading }) => {
  const { sortBy, order, onSort } = sorting || {};
  const { page = 1, totalPages = 1, total = 0, limit = 10, onPageChange } = pagination || {};

  const handleHeaderClick = (column) => {
    if (column.sortable && onSort) {
      const newOrder = sortBy === column.key && order === 'asc' ? 'desc' : 'asc';
      onSort(column.key, newOrder);
    }
  };

  return (
    <div className="bg-white border border-[#E2DDD5] rounded-none overflow-hidden shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-[#18181B]">
          <thead className="bg-[#F7F4EE] text-xs font-semibold text-[#64635E] uppercase tracking-wider border-b border-[#E2DDD5]">
            <tr>
              {columns.map((col) => (
                <th
                  key={col.key}
                  onClick={() => handleHeaderClick(col)}
                  className={`px-6 py-3.5 ${
                    col.sortable ? 'cursor-pointer select-none hover:text-[#18181B] transition-colors' : ''
                  }`}
                >
                  <div className="flex items-center gap-1.5">
                    <span>{col.label}</span>
                    {col.sortable && (
                      <span className="text-[#64635E]">
                        {sortBy === col.key ? (
                          order === 'asc' ? (
                            <ArrowUp size={13} strokeWidth={2} className="text-[#1E3B2B]" />
                          ) : (
                            <ArrowDown size={13} strokeWidth={2} className="text-[#1E3B2B]" />
                          )
                        ) : (
                          <ArrowUpDown size={13} strokeWidth={1.5} />
                        )}
                      </span>
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2DDD5] bg-white">
            {loading ? (
              <tr>
                <td colSpan={columns.length} className="px-6 py-12 text-center text-[#64635E]">
                  <div className="flex items-center justify-center gap-3">
                    <div className="w-4 h-4 border-2 border-[#1E3B2B] border-t-transparent rounded-full animate-spin"></div>
                    <span className="text-xs uppercase tracking-wider font-medium">Loading records...</span>
                  </div>
                </td>
              </tr>
            ) : data.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="px-6 py-12 text-center text-[#64635E] text-sm italic">
                  No records found matching criteria.
                </td>
              </tr>
            ) : (
              data.map((row, idx) => (
                <tr key={row.id || idx} className="hover:bg-[#F7F4EE]/60 transition-colors">
                  {columns.map((col) => (
                    <td key={col.key} className="px-6 py-3.5 whitespace-nowrap">
                      {col.render ? col.render(row) : row[col.key] || '—'}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      {pagination && (
        <div className="px-6 py-3.5 bg-[#F7F4EE] border-t border-[#E2DDD5] flex items-center justify-between text-xs text-[#64635E]">
          <div>
            Showing <span className="font-semibold text-[#18181B]">{data.length > 0 ? (page - 1) * limit + 1 : 0}</span> to{' '}
            <span className="font-semibold text-[#18181B]">{Math.min(page * limit, total)}</span> of{' '}
            <span className="font-semibold text-[#18181B]">{total}</span> entries
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onPageChange(page - 1)}
              disabled={page <= 1 || loading}
              className="p-1.5 rounded-sm border border-[#E2DDD5] bg-white hover:bg-stone-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors text-[#18181B]"
            >
              <ChevronLeft size={16} strokeWidth={1.5} />
            </button>
            <span className="px-2 text-[#64635E]">
              Page <strong className="text-[#18181B]">{page}</strong> of <strong className="text-[#18181B]">{totalPages || 1}</strong>
            </span>
            <button
              onClick={() => onPageChange(page + 1)}
              disabled={page >= totalPages || loading}
              className="p-1.5 rounded-sm border border-[#E2DDD5] bg-white hover:bg-stone-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors text-[#18181B]"
            >
              <ChevronRight size={16} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default DataTable;
