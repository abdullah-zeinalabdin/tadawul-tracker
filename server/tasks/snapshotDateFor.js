export function snapshotDateFor(now = new Date()) {
    // Shift by +3h so the UTC getters read Riyadh wall-clock time
    const riyadh = new Date(now.getTime() + 3 * 60 * 60 * 1000);

    // Before 15:30 Riyadh the market hasn't closed, so the prices belong to the previous day
    const minutes = riyadh.getUTCHours() * 60 + riyadh.getUTCMinutes();
    if (minutes < 15 * 60 + 30) {
        riyadh.setUTCDate(riyadh.getUTCDate() - 1);
    }

    // Tadawul is closed Fri (5) and Sat (6), so roll back to Thursday
    while (riyadh.getUTCDay() === 5 || riyadh.getUTCDay() === 6) {
        riyadh.setUTCDate(riyadh.getUTCDate() - 1);
    }

    riyadh.setUTCHours(0, 0, 0, 0);
    return riyadh;
};

export function isMarketHours(now = new Date()) {
    const riyadh = new Date(now.getTime() + 3 * 60 * 60 * 1000);
    const day = riyadh.getUTCDay();
    if (day === 5 || day === 6) return false; // Fri/Sat closed
    const minutes = riyadh.getUTCHours() * 60 + riyadh.getUTCMinutes();
    return minutes >= 10 * 60 && minutes < 15 * 60 + 30;
};