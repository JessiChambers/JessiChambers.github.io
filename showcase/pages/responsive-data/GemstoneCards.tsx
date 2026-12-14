import { Card } from "../../../Jacinth/src";
import {
    type Gemstone,
    formatPrice,
    formatCarats,
    getInventoryStatus,
    inventoryStatuses
} from "./data";

interface GemstoneCardsProps {
    records: readonly Gemstone[];
}

function GemstoneCard({ record }: { record: Gemstone }) {
    const status = inventoryStatuses[
        getInventoryStatus(record.quantity)
    ];

    return (
        <Card>
            <div className="gemstone-card-layout">
                <div className="gemstone-card-identity">
                    <div className="gemstone-card-title">
                        <i
                            className="fa-light fa-gem"
                            aria-hidden="true"
                        />

                        <div>
                            <h3>{record.name}</h3>
                            <span className="gemstone-card-sku">
                                {record.sku}
                            </span>
                        </div>
                    </div>

                    <div className="gemstone-card-origin">
                        <i
                            className="fa-light fa-location-dot"
                            aria-hidden="true"
                        />
                        <span>{record.origin}</span>
                    </div>
                </div>

                <div className="gemstone-card-details">
                    <div className="gemstone-card-detail-group">
                        <span className="gemstone-card-group-label">
                            Classification
                        </span>

                        <dl>
                            <div>
                                <dt>Variety</dt>
                                <dd>{record.variety}</dd>
                            </div>

                            <div>
                                <dt>Color</dt>
                                <dd>{record.color}</dd>
                            </div>
                        </dl>
                    </div>

                    <div className="gemstone-card-detail-group">
                        <span className="gemstone-card-group-label">
                            Physical Details
                        </span>

                        <dl>
                            <div>
                                <dt>Cut</dt>
                                <dd>{record.cut}</dd>
                            </div>

                            <div>
                                <dt>Carats</dt>
                                <dd>{formatCarats(record.carats)}</dd>
                            </div>
                        </dl>
                    </div>
                </div>

                <div className="gemstone-card-inventory">
                    <span
                        className="inventory-status"
                        data-variant={`${status.variant}-pale`}
                    >
                        {status.label}
                    </span>
                    <span className="gemstone-card-quantity">
                        Quantity: {record.quantity}
                    </span>
                    <span className="gemstone-card-price">
                        {formatPrice(record.price)}
                    </span>
                </div>
            </div>
        </Card>
    );
}

export function GemstoneCards({
    records
}: GemstoneCardsProps) {
    return (
        <div className="gemstone-cards-wrapper">
            <ul
                className="gemstone-cards"
                role="list"
                aria-label="Gemstone inventory"
            >
                {records.map(record => (
                    <li key={record.sku}>
                        <GemstoneCard record={record} />
                    </li>
                ))}
            </ul>
        </div>
    );
}