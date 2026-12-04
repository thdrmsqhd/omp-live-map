import { Module } from "@nestjs/common";
import { DatabaseModule } from "./database/database.module";
import { WriteQueueModule } from "./database/write-queue.module";
import { HealthController } from "./health/health.controller";

@Module({
  imports: [DatabaseModule, WriteQueueModule],
  controllers: [HealthController],
})
export class AppModule {}
