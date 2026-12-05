import type { PriceVariant, Product } from "@crevio/sdk/models";

type WithPrices = Pick<Product, "priceVariants">;

export function availableVariants(product: WithPrices): PriceVariant[] {
	return product.priceVariants.filter((v) => !v.hidden && !v.archived);
}

export function isAvailable(product: WithPrices): boolean {
	return availableVariants(product).length > 0;
}
