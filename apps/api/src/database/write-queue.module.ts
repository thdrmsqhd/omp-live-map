import { Module } from "@nestjs/common";
import { WriteQueue } from "./write-queue";

@Module({
  providers: [WriteQueue],
  exports: [WriteQueue],
})
export class WriteQueueModule {}
