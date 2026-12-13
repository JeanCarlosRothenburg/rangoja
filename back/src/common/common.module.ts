import { Module } from "@nestjs/common";
import { PlatformConfig } from "./platform-config.js";
import { PlatformConfigController } from "./platform-config.controller.js";

@Module({
    controllers: [PlatformConfigController],
    providers: [{ provide: PlatformConfig, useValue: PlatformConfig.getInstance() }],
    exports: [PlatformConfig]
})
export class CommonModule {}
