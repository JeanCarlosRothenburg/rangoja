/**
 * Singleton
 */
export class PlatformConfig {
    private static instance: PlatformConfig
    private orderCounter: number = 0
    private constructor() {}

    nextOrderId(): string {
        return `PED-${String(++this.orderCounter).padStart(6, '0')}`
    }
}