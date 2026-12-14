import {
    type Gemstone,
    formatPrice,
    formatCarats,
    getInventoryStatus,
    inventoryStatuses
} from "./data";

interface GemstoneTableProps {
    records: readonly Gemstone[];
}

export function GemstoneTable({ records }: GemstoneTableProps) {
    return (
        <div className="gemstone-table-wrapper">
            <table className="gemstone-table" aria-label="Gemstone inventory">
                <thead>
                    <tr>
                        <th scope="col">SKU</th>
                        <th scope="col">Gemstone</th>
                        <th scope="col">Variety</th>
                        <th scope="col">Color</th>
                        <th scope="col">Cut</th>
                        <th scope="col">Origin</th>
                        <th scope="col">Carats</th>
                        <th scope="col">Price</th>
                        <th scope="col">Quantity</th>
                        <th scope="col">Status</th>
                    </tr>
                </thead>
                <tbody>
                    {records.map(record => {
                        const status = inventoryStatuses[
                            getInventoryStatus(record.quantity)
                        ];

                        return (
                            <tr key={record.sku}>
                                <td>{record.sku}</td>
                                <th scope="row">{record.name}</th>
                                <td>{record.variety}</td>
                                <td>{record.color}</td>
                                <td>{record.cut}</td>
                                <td>{record.origin}</td>
                                <td className="numeric">
                                    {formatCarats(record.carats)}
                                </td>
                                <td className="numeric">
                                    {formatPrice(record.price)}
                                </td>
                                <td className="numeric">
                                    {record.quantity}
                                </td>
                                <td>
                                    <span
                                        className="inventory-status"
                                        data-variant={`${status.variant}-pale`}
                                    >
                                        {status.label}
                                    </span>
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
}