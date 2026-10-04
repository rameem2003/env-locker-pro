-- CreateEnum
CREATE TYPE "PricePlanType" AS ENUM ('FREE', 'PRO');

-- CreateTable
CREATE TABLE "price_plan" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "planType" "PricePlanType" NOT NULL DEFAULT 'FREE',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "expiredAt" TIMESTAMP(3),
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "price_plan_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "price_plan_userId_key" ON "price_plan"("userId");

-- CreateIndex
CREATE INDEX "price_plan_userId_idx" ON "price_plan"("userId");

-- AddForeignKey
ALTER TABLE "price_plan" ADD CONSTRAINT "price_plan_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;
