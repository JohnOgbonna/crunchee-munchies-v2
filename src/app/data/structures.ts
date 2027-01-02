export interface NavSubsections {
    [key: string]: {
        [key: string]: {
            link: string;
            name?: string;
        };
    };
};
export interface NavSubsection {
    [key: string]: {
        link: string;
        name: string;
    };
}


export const navSections = {
    shop: 'Shop',
    about: 'About',
    whereToFindUs: 'Where to Find Us',
    connect: 'Connect',
}

export const adminNavSections = {
    orders: 'Orders',
    items: 'Items',
    account: 'Account',
    signOut: 'Sign Out',
}
