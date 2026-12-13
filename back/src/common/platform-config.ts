/**
 * Singleton
 */
export class PlatformConfig {
    private static readonly instance: PlatformConfig = new PlatformConfig()
    private orderCounter: number = 0
    serviceFeePercent: number = 10
    maxDeliveryRadiusKm: number = 10

    private constructor() {}

    static getInstance(): PlatformConfig {
        return PlatformConfig.instance
    }

    nextOrderId(): string {
        return `PED-${String(++this.orderCounter).padStart(6, '0')}`
    }
}
