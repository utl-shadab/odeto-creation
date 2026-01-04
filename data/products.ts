export type Product = {
    id: string
    slug: string

    // Core
    title: string
    subtitle: string
    description: string

    // Classification
    category: "Seatings" | "Tables" | "Partition" | "Storage & Shelves"
    type: string

    // Media
    images: string[]

    // Materials
    material: string
    finishes: string[]

    // Specs
    specifications: {
        category: string
        type: string
        dimensions: string
        warranty: string
    }

    // Meta (SEO / UI)
    isFeatured?: boolean
}
export const products: Product[] = [
    {
        id: "1",
        slug: "perennial",
        title: "Perennial",
        subtitle: "Accent chair",
        description:
            "Crafted with meticulous attention to detail, the Perennial represents the perfect fusion of traditional craftsmanship and contemporary design. Each piece is handcrafted by skilled artisans using premium materials, ensuring both durability and timeless appeal. This accent chair seamlessly blends functionality with aesthetic beauty, making it an ideal addition to any modern living space.",
        category: "Seatings",
        type: "Accent chair",
        images: [
            "/images/Perennial.png",
            "/images/Perennial.png",
            "/images/Perennial.png",
            "/images/Perennial.png",
        ],
        material: "Wood",
        finishes: ["Walnut", "Charcoal", "Light Oak"],
        specifications: {
            category: "Seatings",
            type: "Accent chair",
            dimensions: "Custom Available",
            warranty: "2 Years",
        },
        isFeatured: true,
    },

    {
        id: "2",
        slug: "barbed",
        title: "Barbed",
        subtitle: "Partition",
        description:
            "Barbed is a sculptural partition system designed to define space while maintaining visual fluidity. Its organic cut-outs create a balance between privacy and openness.",
        category: "Partition",
        type: "Partition",
        images: ["/images/Perennial.png"],
        material: "Wood",
        finishes: ["Natural Oak", "Smoked Ash"],
        specifications: {
            category: "Partition",
            type: "Partition",
            dimensions: "Custom Available",
            warranty: "2 Years",
        },
    },

    {
        id: "3",
        slug: "yucca",
        title: "Yucca",
        subtitle: "Accent chair",
        description:
            "Yucca blends bold geometry with playful ergonomics. Designed as an accent piece, it adds character and artistic presence to any interior.",
        category: "Seatings",
        type: "Accent chair",
        images: ["/images/yucca.png"],
        material: "Wood",
        finishes: ["Black", "Ivory", "Stone Grey"],
        specifications: {
            category: "Seatings",
            type: "Accent chair",
            dimensions: "Standard",
            warranty: "2 Years",
        },
    },

    {
        id: "4",
        slug: "homage",
        title: "Homage",
        subtitle: "Center table",
        description:
            "Homage is inspired by classical arches and architectural rhythm. A solid, grounded center table that anchors living spaces with timeless elegance.",
        category: "Tables",
        type: "Center table",
        images: ["/images/Perennial.png"],
        material: "Wood",
        finishes: ["Walnut", "Natural"],
        specifications: {
            category: "Tables",
            type: "Center table",
            dimensions: "1200 × 600 × 420 mm",
            warranty: "2 Years",
        },
    },
]
