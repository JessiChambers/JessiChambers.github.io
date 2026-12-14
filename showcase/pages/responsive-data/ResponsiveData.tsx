import { useState } from "react";
import { Button, Card } from "../../../Jacinth/src";
import { DemoPage } from "../../components/DemoPage";
import { GemstoneTable } from "./GemstoneTable";
import { GemstoneResponsiveTable } from "./GemstoneResponsiveTable";
import { gemstones } from "./data";
import { Pagination } from "./Pagination";
import { GemstoneCards } from "./GemstoneCards";

type Presentation = "traditional" | "responsive" | "card";


export function ResponsiveData() {
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);
    const [presentation, setPresentation] =
        useState<Presentation>("responsive");

    const startIndex = (page - 1) * pageSize;

    const pageRecords = gemstones.slice(
        startIndex,
        startIndex + pageSize
    );

    function handlePageSizeChange(size: number) {
        setPageSize(size);
        setPage(1);
    }

    return (
        <DemoPage
            title="Responsive Data"
            description="An exploration of responsive data presentation
                that preserves information, functionality, and usability
                across container sizes."
        >
            <div className="responsive-data">
                <Card
                    header= {
                        <div className="gemstone-card-header">
                            <h2>Gemstone Inventory</h2>                        
                            <div
                                className="presentation-toggle"
                                role="group"
                                aria-label="Data presentation"
                            >
                                <Button
                                    variant="royal-air"
                                    appearance={presentation === "traditional"
                                        ? undefined
                                        : "text"}
                                    aria-pressed={presentation === "traditional"}
                                    onClick={() => setPresentation("traditional")}
                                >
                                    <svg 
                                        xmlns="http://www.w3.org/2000/svg" 
                                        width="24" 
                                        height="24" 
                                        viewBox="0 0 24 24" 
                                        fill="none" 
                                        stroke="currentColor" 
                                        stroke-width="1.5" 
                                        stroke-linecap="round" 
                                        stroke-linejoin="round"
                                        style={{scale: "75%"}}>
                                        <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                                        <path d="M3 5a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-14" />
                                        <path d="M3 10h18" />
                                        <path d="M10 3v18" />
                                    </svg>
                                    <div>
                                        Traditional
                                    </div>
                                </Button>

                                <Button
                                    variant="royal-air"
                                    appearance={presentation === "responsive"
                                        ? undefined
                                        : "text"}
                                    aria-pressed={presentation === "responsive"}
                                    onClick={() => setPresentation("responsive")}
                                >
                                    <svg 
                                        xmlns="http://www.w3.org/2000/svg" 
                                        width="24"
                                        height="24"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        stroke-width="1.5" 
                                        stroke-linecap="round" 
                                        stroke-linejoin="round"
                                        style={{scale: "75%"}}>
                                        <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                                        <path d="M4 6a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v2a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2l0 -2" />
                                        <path d="M4 16a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v2a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2l0 -2" />
                                    </svg>
                                    <div>
                                        Responsive
                                    </div>
                                </Button>

                                <Button
                                    variant="royal-air"
                                    appearance={presentation === "card"
                                        ? undefined
                                        : "text"}
                                    aria-pressed={presentation === "card"}
                                    onClick={() => setPresentation("card")}
                                >
                                    <svg 
                                        xmlns="http://www.w3.org/2000/svg" 
                                        width="24" 
                                        height="24" 
                                        viewBox="0 0 24 24" 
                                        fill="none" 
                                        stroke="currentColor" 
                                        stroke-width="2" 
                                        stroke-linecap="round" 
                                        stroke-linejoin="round" 
                                        style={{scale: "75%"}}>
                                        <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                                        <path d="M12 4l-8 4l8 4l8 -4l-8 -4" />
                                        <path d="M4 12l8 4l8 -4" />
                                        <path d="M4 16l8 4l8 -4" />
                                    </svg>
                                    <div>
                                        Cards
                                    </div>
                                </Button>
                            </div>
                        </div>                        
                    }>
                    <div className="inventory-content">
                        {presentation === "traditional" && 
                            <GemstoneTable records={pageRecords} />
                        }
                        {presentation === "responsive" && 
                            <GemstoneResponsiveTable records={pageRecords} />
                        }
                        {presentation === "card" && 
                            <GemstoneCards records={pageRecords} />
                        }
                        <Pagination
                            totalRecords={gemstones.length}
                            page={page}
                            pageSize={pageSize}
                            onPageChange={setPage}
                            onPageSizeChange={handlePageSizeChange}
                        />
                    </div>
                </Card>
            </div>
        </DemoPage>
    );
}