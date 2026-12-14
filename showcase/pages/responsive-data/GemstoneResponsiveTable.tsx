import type { ReactNode } from "react";
import {
    type Gemstone,
    formatPrice,
    formatCarats,
    getInventoryStatus,
    inventoryStatuses
} from "./data";

interface GemstoneResponsiveTableProps {
    records: readonly Gemstone[];
}

interface GemstoneColumn {
    area: string;
    label: string;
    groupedLabel?: string;
    render: (record: Gemstone) => ReactNode;
}

const columns: GemstoneColumn[] = [
    {
        area: "sku",
        label: "SKU",
        render: record => record.sku
    },
    {
        area: "name",
        label: "Gemstone",
        render: record => record.name
    },
    {
        area: "variety",
        label: "Variety",
        groupedLabel: "Characteristics",
        render: record => record.variety
    },
    {
        area: "color",
        label: "Color",
        render: record => record.color
    },
    {
        area: "cut",
        label: "Cut",
        groupedLabel: "Physical Details",
        render: record => record.cut
    },
    {
        area: "origin",
        label: "Origin",
        render: record => record.origin
    },
    {
        area: "carats",
        label: "Carats",
        render: record => formatCarats(record.carats)
    },
    {
        area: "price",
        label: "Price",
        render: record => formatPrice(record.price)
    },
    {
        area: "quantity",
        label: "Quantity",
        groupedLabel: "Inventory",
        render: record => record.quantity
    },
    {
        area: "status",
        label: "Status",
        render: record => {
            const status = inventoryStatuses[
                getInventoryStatus(record.quantity)
            ];

            return (
                <span
                    className="inventory-status"
                    data-variant={`${status.variant}-pale`}
                >
                    {status.label}
                </span>
            );
        }
    }
];

export function GemstoneResponsiveTable({
    records
}: GemstoneResponsiveTableProps) {
    return (
        <div className="gemstone-responsive-table-wrapper">
            <table
                className="gemstone-responsive-table"
                aria-label="Gemstone inventory"
            >
                <thead>
                    <tr>
                        <th scope="col">
                            <span className="visually-hidden">
                                Gemstone record
                            </span>

                            <div
                                className="gemstone-record-grid"
                                aria-hidden="true"
                            >
                                {columns.map(column => (
                                    <div
                                        key={column.area}
                                        className="gemstone-record-field-header"
                                        data-field={column.area}
                                    >
                                        <span className="field-label">
                                            {column.label}
                                        </span>

                                        {column.groupedLabel && (
                                            <span className="field-grouped-label">
                                                {column.groupedLabel}
                                            </span>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </th>
                    </tr>
                </thead>

                <tbody>
                    {records.map(record => (
                        <tr key={record.sku}>
                            <td>
                                <dl className="gemstone-record-grid">
                                    {columns.map(column => (
                                        <div
                                            key={column.area}
                                            className="gemstone-record-field"
                                            data-field={column.area}
                                        >
                                            <dt>{column.label}</dt>
                                            <dd>{column.render(record)}</dd>
                                        </div>
                                    ))}
                                </dl>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}