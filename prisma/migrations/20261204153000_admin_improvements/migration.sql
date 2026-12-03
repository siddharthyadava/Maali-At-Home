-- Add lightweight editorial controls to existing content.
ALTER TABLE "Service" ADD COLUMN "featured" BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE "Project" ADD COLUMN "sortOrder" INTEGER NOT NULL DEFAULT 0;
ALTER TABLE "Testimonial" ADD COLUMN "sortOrder" INTEGER NOT NULL DEFAULT 0;
ALTER TABLE "ContactMessage" ADD COLUMN "readAt" TIMESTAMP(3);

-- Keep previously resolved messages out of the unread queue.
UPDATE "ContactMessage" SET "readAt" = "createdAt" WHERE "resolved" = true;

-- Preserve the current newest-first order when the new ordering controls appear.
WITH ranked AS (
  SELECT "id", ROW_NUMBER() OVER (ORDER BY "createdAt" DESC) - 1 AS position
  FROM "Project"
)
UPDATE "Project"
SET "sortOrder" = ranked.position
FROM ranked
WHERE "Project"."id" = ranked."id";

WITH ranked AS (
  SELECT "id", ROW_NUMBER() OVER (ORDER BY "createdAt" DESC) - 1 AS position
  FROM "Testimonial"
)
UPDATE "Testimonial"
SET "sortOrder" = ranked.position
FROM ranked
WHERE "Testimonial"."id" = ranked."id";

CREATE TABLE "SiteSetting" (
  "id" TEXT NOT NULL DEFAULT 'main',
  "email" TEXT NOT NULL,
  "phone" TEXT NOT NULL,
  "whatsapp" TEXT NOT NULL,
  "address" TEXT,
  "instagramUrl" TEXT,
  "facebookUrl" TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "SiteSetting_pkey" PRIMARY KEY ("id")
);
