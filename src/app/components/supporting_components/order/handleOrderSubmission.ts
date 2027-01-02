import { submitOrder } from "@/app/actions/submitOrder";
import { getVariantName } from "@/app/lib/variants";
import { item, itemId, itemSizeVariation, Orders } from "@/app/typesAndInterfaces/orderTypes";
import { FormDataType } from "@/app/data/customerFields";


export const handleOrderSubmission = async (
    data: FormDataType,
    item: itemId,
    items: Record<string, item> | undefined,
    orders: Orders,
    removeOrder: (id: itemId) => void,
    handleOrderSuccess: (name: string, email: string, submittedOrderId: string) => void,
    reset: () => void,
    setLoading: (loading: boolean) => void,
    toast: (message: string, options?: { error?: boolean } | undefined) => void
) => {
    setLoading(true);
    const selectedOrder = orders[item];

    if (!selectedOrder) {
        toast("No order found for this item.", { error: true });
        setLoading(false);
        return;
    }

    const selectedItem = items?.[item] || null;
    if (!selectedItem) {
        toast("No item found for this order.", { error: true });
        setLoading(false);
        return;
    }

    if (!selectedItem.size_variants) {
        toast("No variants found for this item.", { error: true });
        setLoading(false);
        return;
    }

    const selectedSizeVariants: Record<string, itemSizeVariation> = {};

    selectedItem.size_variants.forEach((variant: itemSizeVariation) => {
        if (selectedOrder.variations[variant.id]) {
            selectedSizeVariants[variant.id] = variant
        }
    })

    const soldOut = Object.values(selectedSizeVariants).find(({ isAvailable }) => isAvailable === false);
    if (soldOut) {
        toast(`${getVariantName(soldOut)} is sold out. Please remove it to continue.`, { error: true });
        setLoading(false);
        return;
    }

    if(selectedItem.size_variants.some(variant=>variant.pickupOnly) && data.needsDelivery){
        toast("This item is only available for pickup in North West Calgary", { error: true });
        setLoading(false);
        return;
    }

    // Only what was chosen and how many. The server works out the prices itself.
    const quantities: Record<string, number> = {};
    let expectedTotal = 0;
    Object.values(selectedSizeVariants).forEach(({ id, price }) => {
        quantities[id] = selectedOrder.variations[id].quantity;
        expectedTotal += price * quantities[id];
    });

    try {
        const response = await submitOrder(data, { itemId: selectedItem.id, quantities, expectedTotal });

        if (response?.error) {
            toast(`Order failed: ${response.error}`, { error: true });
        } else if (response) {
            handleOrderSuccess(data.firstName, data.email, response.orderId ? response.orderId : "");

            setTimeout(() => {
                reset(); // ✅ Clear form safely after updates
                removeOrder(item);
            }, 150);
        } else {
            toast("An unknown error occurred.", { error: true });
        }
    } catch (error) {
        toast(`Order failed: ${error}`, { error: true });
    } finally {
        setLoading(false);
    }
};
