from pathlib import Path
import sqlite3

ROOT = Path(__file__).resolve().parents[1]
DB_PATH = ROOT / "prisma" / "dev.db"

SCHEMA = """
PRAGMA foreign_keys=ON;

CREATE TABLE "Account" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "name" TEXT NOT NULL UNIQUE,
  "segment" TEXT NOT NULL,
  "channel" TEXT NOT NULL,
  "tier" TEXT NOT NULL,
  "region" TEXT NOT NULL,
  "owner" TEXT NOT NULL,
  "annualValue" REAL NOT NULL,
  "margin" REAL NOT NULL,
  "riskScore" INTEGER NOT NULL,
  "status" TEXT NOT NULL,
  "certifications" TEXT NOT NULL,
  "terms" TEXT NOT NULL,
  "nextReview" DATETIME NOT NULL,
  "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" DATETIME NOT NULL
);

CREATE TABLE "Contact" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "name" TEXT NOT NULL,
  "role" TEXT NOT NULL,
  "email" TEXT NOT NULL,
  "phone" TEXT NOT NULL,
  "accountId" TEXT NOT NULL,
  "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "Contact_accountId_fkey" FOREIGN KEY ("accountId") REFERENCES "Account" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE TABLE "Opportunity" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "name" TEXT NOT NULL,
  "stage" TEXT NOT NULL,
  "priority" TEXT NOT NULL,
  "estimatedValue" REAL NOT NULL,
  "confidence" INTEGER NOT NULL,
  "closeDate" DATETIME NOT NULL,
  "productLine" TEXT NOT NULL,
  "accountId" TEXT NOT NULL,
  "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" DATETIME NOT NULL,
  CONSTRAINT "Opportunity_accountId_fkey" FOREIGN KEY ("accountId") REFERENCES "Account" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE TABLE "Order" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "poNumber" TEXT NOT NULL,
  "sku" TEXT NOT NULL,
  "productLine" TEXT NOT NULL,
  "volume" INTEGER NOT NULL,
  "shipDate" DATETIME NOT NULL,
  "fulfillment" TEXT NOT NULL,
  "revenue" REAL NOT NULL,
  "accountId" TEXT NOT NULL,
  "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "Order_accountId_fkey" FOREIGN KEY ("accountId") REFERENCES "Account" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE TABLE "Task" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "title" TEXT NOT NULL,
  "priority" TEXT NOT NULL,
  "dueAt" DATETIME NOT NULL,
  "state" TEXT NOT NULL,
  "accountId" TEXT,
  "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" DATETIME NOT NULL,
  CONSTRAINT "Task_accountId_fkey" FOREIGN KEY ("accountId") REFERENCES "Account" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

CREATE TABLE "ProductionSignal" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "ingredient" TEXT NOT NULL,
  "category" TEXT NOT NULL,
  "status" TEXT NOT NULL,
  "impact" TEXT NOT NULL,
  "dueAt" DATETIME NOT NULL,
  "accountId" TEXT,
  "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "ProductionSignal_accountId_fkey" FOREIGN KEY ("accountId") REFERENCES "Account" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

CREATE INDEX "Contact_accountId_idx" ON "Contact"("accountId");
CREATE INDEX "Opportunity_accountId_idx" ON "Opportunity"("accountId");
CREATE INDEX "Order_accountId_idx" ON "Order"("accountId");
CREATE INDEX "Task_accountId_idx" ON "Task"("accountId");
CREATE INDEX "ProductionSignal_accountId_idx" ON "ProductionSignal"("accountId");
"""


def main() -> None:
  DB_PATH.parent.mkdir(parents=True, exist_ok=True)
  if DB_PATH.exists():
    DB_PATH.unlink()

  with sqlite3.connect(DB_PATH) as connection:
    connection.executescript(SCHEMA)

  print(f"Initialized {DB_PATH}")


if __name__ == "__main__":
  main()
