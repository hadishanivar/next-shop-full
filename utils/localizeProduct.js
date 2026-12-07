import demoProducts from "@/data/products";

/** Keep the built-in sample catalog Persian even when an older database seed exists. */
export function localizeSeedProduct(product) {
    const sample = demoProducts.find((item) => item.slug === product.slug);
    if (!sample) return product;

    const storedPrice = Number(product.price);
    const isLegacySamplePrice = storedPrice === 200 || storedPrice === 300;

    return {
        ...product,
        name: sample.name,
        description: sample.description,
        category: sample.category,
        image: sample.image,
        price: isLegacySamplePrice ? sample.price : product.price,
    };
}
