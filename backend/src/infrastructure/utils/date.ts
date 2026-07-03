export function isFutureDate(targetDate: Date) {
    const targetTime = new Date(targetDate).getTime();
    const currentTime = new Date().getTime();
    return targetTime > currentTime;
}