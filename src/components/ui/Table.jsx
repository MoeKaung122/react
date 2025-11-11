import React from "react";

const Table = ({ columns, data }) => {
  return (
    <div className="overflow-x-auto bg-white shadow-lg rounded-sm">
      <table className="min-w-full border-collapse">
        <thead className="bg-gray-100 border-b">
          <tr>
            {columns.map((column, index) => (
              <th
                key={index}
                className="text-left py-3 px-5 font-semibold text-gray-700 uppercase tracking-wide"
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {data.map((row, rowIndex) => (
            <tr
              key={rowIndex}
              className="border-b hover:bg-gray-50 transition-colors duration-200"
            >
              {columns.map((column, columnIndex) => (
                <td
                  key={columnIndex}
                  className="py-3 px-5 text-gray-700 max-w-xs truncate"
                >
                  {column.render ? column.render(row) : row[column.accessor]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Table;
