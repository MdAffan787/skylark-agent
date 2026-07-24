function getColumn(item, keyword) {
    const col = item.column_values.find(c =>
        c.id.toLowerCase().includes(keyword.toLowerCase())
    );

    return col ? col.text : "";
}

function calculateAnalytics(deals, workOrders) {

    const result = {};

    // Total Counts
    result.totalDeals = deals.length;
    result.totalWorkOrders = workOrders.length;

    // Won Deals
    result.wonDeals = deals.filter(d =>
        getColumn(d, "status").toLowerCase() === "won"
    ).length;

    // Sector Distribution
    const sectors = {};

    deals.forEach(d => {

        const sector = getColumn(d, "sector") || "Unknown";

        sectors[sector] = (sectors[sector] || 0) + 1;

    });

    result.sectors = sectors;

    // Work Order Status
    const workStatus = {};

    workOrders.forEach(w => {

        const status = getColumn(w, "execution") || "Unknown";

        workStatus[status] = (workStatus[status] || 0) + 1;

    });

    result.workOrderStatus = workStatus;

    return result;

}

module.exports = calculateAnalytics;