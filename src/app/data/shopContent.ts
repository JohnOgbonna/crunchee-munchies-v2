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

// The cart that slides out from the side
export const cartContent = {
    title: "Your order",
    closeLabel: "Close cart",
    loadingLabel: "Loading your order...",
    emptyTitle: "Your cart is empty",
    emptyDescription: "Find your crunch and it'll show up here.",
    shopLabel: "Browse the shop",
    separateOrdersNote: "Each product is its own order, so you'll complete them one at a time.",
    unavailableLabel: "This item is no longer available.",
    editLabel: "Edit",
    removeLabel: "Remove",
    totalLabel: "Total",
    emptyCartLabel: "Empty cart",
    emptyCartQuestion: "Remove everything from your cart?",
};
