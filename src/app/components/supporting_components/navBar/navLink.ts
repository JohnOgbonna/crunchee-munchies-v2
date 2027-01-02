import { item } from "@/app/typesAndInterfaces/orderTypes";

export interface NavLink {
    href: string;
    label: string;
    products: item[]; // listed under the link; empty for most links
}

// "/shop" also counts as current on "/shop/chin_chin_standard"
export const isCurrent = (href: string, pathname: string) => pathname === href || pathname.startsWith(`${href}/`);
