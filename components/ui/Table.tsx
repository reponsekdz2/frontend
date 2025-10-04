import React from 'react';

interface Column {
    Header: string;
    accessor: string;
    isNumeric?: boolean;
    Cell?: (props: { row: any }) => React.ReactElement;
}

interface TableProps {
    columns: Column[];
    data: any[];
}

const Table: React.FC<TableProps> = ({ columns, data }) => {
    return (
        <div className="flex flex-col">
            <div className="-my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
                <div className="py-2 align-middle inline-block min-w-full sm:px-6 lg:px-8">
                    <div className="shadow border-b border-gray-200 dark:border-gray-700 sm:rounded-lg">
                        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                            <thead className="bg-gray-50 dark:bg-gray-800">
                                <tr>
                                    {columns.map((column) => (
                                        <th
                                            key={column.accessor}
                                            scope="col"
                                            className={`px-6 py-3 text-left text-xs font-medium text-medium-gray dark:text-dark-text-secondary uppercase tracking-wider ${column.isNumeric ? 'text-right' : ''}`}
                                        >
                                            {column.Header}
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody className="bg-white dark:bg-dark-surface divide-y divide-gray-200 dark:divide-gray-700">
                                {data.map((row, i) => (
                                    <tr key={i} className="hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors duration-200">
                                        {columns.map((column) => (
                                            <td key={column.accessor} className={`px-6 py-4 whitespace-nowrap text-sm text-dark-gray dark:text-dark-text ${column.isNumeric ? 'text-right' : 'text-left'}`}>
                                                {column.Cell ? (
                                                    <column.Cell row={row} />
                                                ) : (
                                                    <div>
                                                        {row[column.accessor]}
                                                    </div>
                                                )}
                                            </td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Table;