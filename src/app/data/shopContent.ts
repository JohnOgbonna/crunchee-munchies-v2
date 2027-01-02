// The wording on the shop page and the product pages. Products, prices and the text under each
// category come from the database.
export const shopContent = {
    eyebrow: "Shop",
    title: "Pick your crunch.",
    description: "Every size and every product we make, all in one place.",
    pickupOnlyLabel: "Pickup only",
    soldOutLabel: "Sold out",
    optionsLabel: (count: number) => `${count} options`,
    flavorsLabel: (count: number) => `${count} flavors`,

    // Product pages
    backLink: { label: "All products", href: "/shop" },
    notFoundTitle: "We couldn't find that product",
    chooseLabel: "Choose one",
    chooseFlavorLabel: "Choose a flavor",
    chooseSizeLabel: "Choose a size",
    savingsLabel: (amount: number) => `Save $${amount}`,
    minimumLabel: (minimum: number, unit: string) => `Minimum order: ${minimum}${unit}`,
    maximumLabel: (maximum: number, unit: string) => `Maximum order: ${maximum}${unit}`,
    addLabel: "Add to cart",
    updateLabel: "Update cart",
    inCartLabel: "In your cart",
    addedMessage: "Added to your cart",
    updatedMessage: "Cart updated",
    inCartTitle: "In your cart",
    completeOrderLabel: "Complete order",
    suggestedTitle: "More from our shop",
};
