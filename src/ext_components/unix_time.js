export function getUnix(
    value   // string
) {
    // Create Date object (local time at 00:00:00)
    const date = new Date(value);

    // Unix timestamp in seconds
    const unixSeconds = Math.floor(date.getTime() / 1000);

    return unixSeconds;
}