-- CreateTable
CREATE TABLE "Headphone" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "brand" TEXT NOT NULL,
    "model" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "imageUrl" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "HeadphoneProfile" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "headphoneId" TEXT NOT NULL,
    "profileName" TEXT NOT NULL,
    "targetCurve" TEXT,
    "sampleRate" INTEGER,
    "gain" REAL,
    "preamp" REAL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "HeadphoneProfile_headphoneId_fkey" FOREIGN KEY ("headphoneId") REFERENCES "Headphone" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Preset" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "headphoneId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    CONSTRAINT "Preset_headphoneId_fkey" FOREIGN KEY ("headphoneId") REFERENCES "Headphone" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "Headphone_brand_model_key" ON "Headphone"("brand", "model");
