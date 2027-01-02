import { buns1, chinChin750Hero, possibleFlavors, teamPhoto, worldWideShipping } from "./images";

// All the wording on the home page. Products and prices come from the database,
// and the store list comes from whereToFindUsContent.
// \u2011 is a hyphen that keeps "chin-chin" on one line.
export const homeContent = {
    hero: {
        eyebrow: "Family owned in Calgary, Alberta",
        title: "Chin-Chin. The Staple African Snack. Perfected.",
        description: "Crunchy, nutmeg-flavored bites made from our own carefully refined recipe.",
        primaryLink: { label: "Shop now", href: "/shop" },
        secondaryLink: { label: "Find a store", href: "/whereToFindUs" },
        image: { src: chinChin750Hero, alt: "A 750g bag of Crunchee Munchies chin-chin" },
    },
    products: {
        title: "What we make",
        link: { label: "See all", href: "/shop" },
        pickupOnlyLabel: "Pickup only",
    },
    about: {
        title: "We're a family owned company",
        description:
            "We believe we make the best chin\u2011chin in the world, and we want to share it with you, and then with the world! Our special recipe, refined to perfection, has earned rave customer reviews. We're based in Calgary, Alberta, and we're growing.",
        link: { label: "Read our story", href: "/about" },
        image: { src: teamPhoto, alt: "Four people in Crunchee Munchies shirts behind a market table of chin-chin" },
    },
    stores: {
        title: "Pick some up in Calgary",
        description: "These local markets carry our chin\u2011chin.",
        link: { label: "See all locations", href: "/whereToFindUs" },
    },
    comingSoon: {
        title: "Coming soon",
        items: [
            {
                title: "Crunchee Munchies Buns",
                description: "Our original creation! Crispy on the outside, soft on the inside.",
                image: buns1,
            },
            {
                title: "New Chin-Chin Flavors",
                description: "Our original, timeless recipe, with more flavors to choose from.",
                image: possibleFlavors,
            },
            {
                title: "Worldwide Shipping",
                description: "We ship within Canada today. Many more countries are next.",
                image: worldWideShipping,
            },
        ],
    },
};
