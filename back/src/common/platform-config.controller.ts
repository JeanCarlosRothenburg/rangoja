import { Body, Controller, Get, Patch } from "@nestjs/common";
import { PlatformConfig } from "./platform-config.js";
import { UpdatePlatformConfigDto } from "./dto/update-platform-config.input.js";

@Controller('config')
export class PlatformConfigController {
    constructor(private readonly platformConfig: PlatformConfig) {}

    @Get()
    find() {
        return {
            serviceFeePercent: this.platformConfig.serviceFeePercent,
            maxDeliveryRadiusKm: this.platformConfig.maxDeliveryRadiusKm
        }
    }

    @Patch()
    update(@Body() updatePlatformConfigDto: UpdatePlatformConfigDto) {
        this.platformConfig.serviceFeePercent = Number(updatePlatformConfigDto.serviceFeePercent)
        this.platformConfig.maxDeliveryRadiusKm = Number(updatePlatformConfigDto.maxDeliveryRadiusKm)
        return this.find()
    }
}
