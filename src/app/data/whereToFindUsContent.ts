import { WhereToFindUsContent } from "../typesAndInterfaces/whereToFindUsTypes";

export const whereToFindUsContent: WhereToFindUsContent = {
    eyebrow: "Stores",
    title: "Where to Find Us",
    description: "Pick up our chin-chin at these local markets in Calgary.",
    directionsLabel: "Directions",
    premiumSellers: {
        title: "Premium Seller",
        description: "Visit our premium seller, Sage Meadows African Market! Find Crunchee Munchies Chin-Chin here in its original, high quality, resealable packaging! And tell them we sent you!",
        sellers: [
            {
                title: "Sage Meadows African Market",
                link: "https://www.instagram.com/sagemeadowsm_as/",
                linkLabel: "See them on Instagram",
                images: [
                    "https://cruncheemunchies.s3.us-west-2.amazonaws.com/chin-chin/sellers/sage-meadows1.png",
                    "https://cruncheemunchies.s3.us-west-2.amazonaws.com/chin-chin/sellers/sage-meadows2.png",
                ],
                locations: [
                    {
                        address: "2971 136 Ave NW #290",
                        googleMapsLink: "https://www.google.com/maps/place/Sage+Meadows+Market+African+Store/@51.1750769,-114.1357422,17z/data=!3m1!4b1!4m6!3m5!1s0x537167e3cf4c1e09:0xb9441f4294334ce4!8m2!3d51.1750736!4d-114.1331673!16s%2Fg%2F11j5b1qp3c?entry=ttu&g_ep=EgoyMDI1MDIxOC4wIKXMDSoJLDEwMjExNDU1SAFQAw%3D%3D"
                    }
                ]
            }
        ]
    },
    supplyTo: {
        title: "We Supply To These Locations",
        description: "We supply Crunchee Munchies Chin-Chin to these locations! Ask for our supplied Chin-Chin here!",
        sellers: [
            {
                title: "African Choice Market",
                link: "https://www.africanchoice.com/",
                linkLabel: "Visit their website",
                images: [
                    "https://cruncheemunchies.s3.us-west-2.amazonaws.com/chin-chin/sellers/african+choice.png"
                ],
                locations: [
                    {
                        address: "Unit 112 - 3604 52nd Avenue NW",
                        googleMapsLink: "https://www.google.com/maps/place/African+Choice+Market/@51.151059,-114.2757501,11z/data=!3m1!5s0x53716f4740004dc7:0x2e4f182b133e4b7c!4m10!1m2!2m1!1safrican+choice+maps!3m6!1s0x53716f47434008f3:0x8912f0f1c78be8!8m2!3d51.1015867!4d-114.1381896!15sChNhZnJpY2FuIGNob2ljZSBtYXBzkgETYWZyaWNhbl9nb29kc19zdG9yZeABAA!16s%2Fg%2F1tjt1m1y?entry=ttu&g_ep=EgoyMDI1MDIxOC4wIKXMDSoJLDEwMjExNDU1SAFQAw%3D%3D"
                    },
                    {
                        address: "12, 2010 30 Avenue NE",
                        googleMapsLink: "https://www.google.com/maps/place/African+Choice+Market/@51.151059,-114.2757501,11z/data=!3m1!5s0x537164c175fb0eb1:0xfb94bffa43c40270!4m10!1m2!2m1!1safrican+choice+maps!3m6!1s0x5371656f964d4aed:0xf787a7c353c39c29!8m2!3d51.080208!4d-114.0107758!15sChNhZnJpY2FuIGNob2ljZSBtYXBzWhAiDmFmcmljYW4gY2hvaWNlkgETYWZyaWNhbl9nb29kc19zdG9yZeABAA!16s%2Fg%2F11hhjyn767?entry=ttu&g_ep=EgoyMDI1MDIxOC4wIKXMDSoJLDEwMjExNDU1SAFQAw%3D%3D"
                    }
                ]
            },
            {
                title: "Mama K's Afro Caribbean Market",
                link: "https://www.instagram.com/mamakayss/",
                linkLabel: "See them on Instagram",
                images: [
                    "https://cruncheemunchies.s3.us-west-2.amazonaws.com/chin-chin/sellers/mama+k.png"
                ],
                locations: [
                    {
                        address: "4133 4 St NW",
                        googleMapsLink: "https://www.google.com/maps/place/Mama+K's+Afro+Caribbean+Market/@51.0886032,-114.0746791,17z/data=!3m1!4b1!4m6!3m5!1s0x537165b8c47b8a2d:0x16a1d385f9cfd9c1!8m2!3d51.0885999!4d-114.0721042!16s%2Fg%2F11pds1bcp8?authuser=0&entry=ttu&g_ep=EgoyMDI1MDIxOC4wIKXMDSoJLDEwMjExNDU1SAFQAw%3D%3D"
                    }
                ]
            }
        ]
    },
    orderOnline: {
        title: "Rather order online?",
        description: "Every size and flavor is in our shop.",
        label: "Shop now",
        href: "/shop",
    },
};
