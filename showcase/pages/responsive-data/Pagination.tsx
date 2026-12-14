import { Button } from "../../../Jacinth/src";

interface PaginationProps {
    totalRecords: number;
    page: number;
    pageSize: number;
    onPageChange: (page: number) => void;
    onPageSizeChange: (pageSize: number) => void;
}

const pageSizes = [5, 10, 20, 25];

export function Pagination({
    totalRecords,
    page,
    pageSize,
    onPageChange,
    onPageSizeChange
}: PaginationProps) {
    const totalPages = Math.max(1, Math.ceil(totalRecords / pageSize));
    const firstRecord = totalRecords === 0
        ? 0
        : (page - 1) * pageSize + 1;
    const lastRecord = Math.min(page * pageSize, totalRecords);

    return (
        <div className="pagination">
            <div className="pagination-summary" aria-live="polite">
                {firstRecord}–{lastRecord} of {totalRecords} records
            </div>

            <nav className="pagination-navigation" aria-label="Pagination">
                <Button
                    variant="royal"
                    appearance="text"
                    aria-label="First page"
                    disabled={page === 1}
                    onClick={() => onPageChange(1)}
                >
                    <i className="fa-light fa-angles-left" aria-hidden="true" />
                </Button>

                <Button
                    variant="royal"
                    appearance="text"
                    aria-label="Previous page"
                    disabled={page === 1}
                    onClick={() => onPageChange(page - 1)}
                >
                    <i className="fa-light fa-angle-left" aria-hidden="true" />
                </Button>

                {Array.from({ length: totalPages }, (_, i) => i + 1)
                    .map(pageNumber => (
                        <Button
                            key={pageNumber}
                            variant="royal"
                            appearance={pageNumber === page ? undefined : "text"}
                            aria-label={`Page ${pageNumber}`}
                            aria-current={pageNumber === page ? "page" : undefined}
                            onClick={() => onPageChange(pageNumber)}
                        >
                            {pageNumber}
                        </Button>
                    ))}

                <Button
                    variant="royal"
                    appearance="text"
                    aria-label="Next page"
                    disabled={page === totalPages}
                    onClick={() => onPageChange(page + 1)}
                >
                    <i className="fa-light fa-angle-right" aria-hidden="true" />
                </Button>

                <Button
                    variant="royal"
                    appearance="text"
                    aria-label="Last page"
                    disabled={page === totalPages}
                    onClick={() => onPageChange(totalPages)}
                >
                    <i className="fa-light fa-angles-right" aria-hidden="true" />
                </Button>
            </nav>

            <label className="pagination-page-size">
                <span>Records per page</span>

                <select
                    value={pageSize}
                    onChange={event =>
                        onPageSizeChange(Number(event.target.value))
                    }
                >
                    {pageSizes.map(size => (
                        <option key={size} value={size}>
                            {size}
                        </option>
                    ))}
                </select>
            </label>
        </div>
    );
}