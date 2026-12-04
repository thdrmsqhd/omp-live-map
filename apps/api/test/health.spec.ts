import { Test } from "@nestjs/testing";
import { INestApplication } from "@nestjs/common";
import request from "supertest";
import { AppModule } from "../src/app.module";

describe("GET /health", () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] }).compile();
    app = moduleRef.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  beforeAll(() => { process.env.DATABASE_PATH = ":memory:"; });

  it("returns ok", async () => {
    await request(app.getHttpServer()).get("/health").expect(200, { status: "ok" });
  });
});
