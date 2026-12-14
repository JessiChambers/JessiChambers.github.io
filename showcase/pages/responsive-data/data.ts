export interface Gemstone {
    sku: string;
    name: string;
    variety: string;
    color: string;
    cut: string;
    origin: string;
    carats: number;
    price: number;
    quantity: number;
}

export type InventoryStatus =
    | "in-stock"
    | "low-stock"
    | "out-of-stock";

export const inventoryStatuses = {
    "in-stock": {
        label: "In Stock",
        variant: "success"
    },
    "low-stock": {
        label: "Low Stock",
        variant: "warning"
    },
    "out-of-stock": {
        label: "Out of Stock",
        variant: "danger"
    }
} as const;

export function getInventoryStatus(
    quantity: number
): InventoryStatus {
    if (quantity === 0) return "out-of-stock";
    if (quantity <= 3) return "low-stock";
    return "in-stock";
}

export function formatPrice(price: number): string {
    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD"
    }).format(price);
}

export function formatCarats(carats: number): string {
    return `${carats.toFixed(2)} ct`;
}

export const gemstones: Gemstone[] = [
    {
        sku: "JC-1001",
        name: "Jacinth",
        variety: "Zircon",
        color: "Reddish Orange",
        cut: "Oval",
        origin: "Sri Lanka",
        carats: 2.45,
        price: 735,
        quantity: 8
    },
    {
        sku: "JC-1002",
        name: "Amethyst",
        variety: "Quartz",
        color: "Deep Purple",
        cut: "Cushion",
        origin: "Brazil",
        carats: 4.82,
        price: 145,
        quantity: 24
    },
    {
        sku: "JC-1003",
        name: "Blue Sapphire",
        variety: "Corundum",
        color: "Royal Blue",
        cut: "Oval",
        origin: "Sri Lanka",
        carats: 1.75,
        price: 2450,
        quantity: 3
    },
    {
        sku: "JC-1004",
        name: "Emerald",
        variety: "Beryl",
        color: "Vivid Green",
        cut: "Emerald",
        origin: "Colombia",
        carats: 2.10,
        price: 3780,
        quantity: 2
    },
    {
        sku: "JC-1005",
        name: "Ruby",
        variety: "Corundum",
        color: "Crimson Red",
        cut: "Round",
        origin: "Mozambique",
        carats: 1.32,
        price: 1980,
        quantity: 0
    },
    {
        sku: "JC-1006",
        name: "Aquamarine",
        variety: "Beryl",
        color: "Pale Blue",
        cut: "Emerald",
        origin: "Brazil",
        carats: 5.60,
        price: 840,
        quantity: 12
    },
    {
        sku: "JC-1007",
        name: "Citrine",
        variety: "Quartz",
        color: "Golden Yellow",
        cut: "Pear",
        origin: "Brazil",
        carats: 6.25,
        price: 125,
        quantity: 32
    },
    {
        sku: "JC-1008",
        name: "Tanzanite",
        variety: "Zoisite",
        color: "Violet Blue",
        cut: "Trillion",
        origin: "Tanzania",
        carats: 3.15,
        price: 1575,
        quantity: 2
    },
    {
        sku: "JC-1009",
        name: "Peridot",
        variety: "Olivine",
        color: "Olive Green",
        cut: "Oval",
        origin: "Pakistan",
        carats: 2.85,
        price: 342,
        quantity: 15
    },
    {
        sku: "JC-1010",
        name: "Morganite",
        variety: "Beryl",
        color: "Peach Pink",
        cut: "Cushion",
        origin: "Madagascar",
        carats: 4.50,
        price: 675,
        quantity: 7
    },
    {
        sku: "JC-1011",
        name: "Alexandrite",
        variety: "Chrysoberyl",
        color: "Green to Red",
        cut: "Oval",
        origin: "Brazil",
        carats: 0.95,
        price: 5700,
        quantity: 1
    },
    {
        sku: "JC-1012",
        name: "Black Opal",
        variety: "Opal",
        color: "Multicolor",
        cut: "Cabochon",
        origin: "Australia",
        carats: 3.80,
        price: 2850,
        quantity: 0
    },
    {
        sku: "JC-1013",
        name: "Rhodolite Garnet",
        variety: "Garnet",
        color: "Raspberry Red",
        cut: "Round",
        origin: "Tanzania",
        carats: 2.20,
        price: 264,
        quantity: 18
    },
    {
        sku: "JC-1014",
        name: "Tsavorite Garnet",
        variety: "Grossular Garnet",
        color: "Brilliant Green",
        cut: "Cushion",
        origin: "Kenya",
        carats: 1.45,
        price: 1305,
        quantity: 3
    },
    {
        sku: "JC-1015",
        name: "Imperial Topaz",
        variety: "Topaz",
        color: "Golden Orange",
        cut: "Pear",
        origin: "Brazil",
        carats: 2.75,
        price: 1375,
        quantity: 4
    },
    {
        sku: "JC-1016",
        name: "London Blue Topaz",
        variety: "Topaz",
        color: "Deep Teal Blue",
        cut: "Emerald",
        origin: "Brazil",
        carats: 7.20,
        price: 216,
        quantity: 26
    },
    {
        sku: "JC-1017",
        name: "Pink Tourmaline",
        variety: "Elbaite",
        color: "Rose Pink",
        cut: "Oval",
        origin: "Nigeria",
        carats: 3.40,
        price: 680,
        quantity: 9
    },
    {
        sku: "JC-1018",
        name: "Paraiba Tourmaline",
        variety: "Elbaite",
        color: "Neon Blue",
        cut: "Pear",
        origin: "Mozambique",
        carats: 1.15,
        price: 4600,
        quantity: 1
    },
    {
        sku: "JC-1019",
        name: "Moonstone",
        variety: "Feldspar",
        color: "Iridescent White",
        cut: "Cabochon",
        origin: "India",
        carats: 5.85,
        price: 234,
        quantity: 16
    },
    {
        sku: "JC-1020",
        name: "Labradorite",
        variety: "Feldspar",
        color: "Iridescent Blue",
        cut: "Cabochon",
        origin: "Madagascar",
        carats: 12.40,
        price: 124,
        quantity: 21
    },
    {
        sku: "JC-1021",
        name: "Pink Spinel",
        variety: "Spinel",
        color: "Hot Pink",
        cut: "Cushion",
        origin: "Vietnam",
        carats: 1.85,
        price: 1480,
        quantity: 3
    },
    {
        sku: "JC-1022",
        name: "Iolite",
        variety: "Cordierite",
        color: "Indigo",
        cut: "Trillion",
        origin: "India",
        carats: 2.90,
        price: 174,
        quantity: 11
    },
    {
        sku: "JC-1023",
        name: "Kunzite",
        variety: "Spodumene",
        color: "Lilac Pink",
        cut: "Emerald",
        origin: "Afghanistan",
        carats: 8.35,
        price: 501,
        quantity: 6
    },
    {
        sku: "JC-1024",
        name: "Padparadscha Sapphire",
        variety: "Corundum",
        color: "Pinkish Orange",
        cut: "Oval",
        origin: "Sri Lanka",
        carats: 1.68,
        price: 5040,
        quantity: 0
    }
];