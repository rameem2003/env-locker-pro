-- AlterTable
ALTER TABLE "Team" ADD COLUMN     "defaultPlan" "PricePlanType" NOT NULL DEFAULT 'FREE';

-- AlterTable
ALTER TABLE "project" ADD COLUMN     "defaultPlan" "PricePlanType" NOT NULL DEFAULT 'FREE';
