import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const demoAccountNames = [
  "Northstar Grocers",
  "Harvest Table Hospitality",
  "FreshCart Marketplaces",
  "Campus & Co. Dining",
];

const demoTaskTitles = [
  "Send revised margin bridge to Harvest Table",
  "Schedule Northstar plant walk-through for category team",
  "Upload FreshCart thermal lane validation packet",
  "Close corrective action loop with Campus & Co.",
];

const demoContactEmails = [
  "evelyn.carter@northstar.example",
  "jon.bell@northstar.example",
  "nina.price@harvesttable.example",
  "andre.flores@harvesttable.example",
  "luis.nakamura@freshcart.example",
  "rosa.grant@campusco.example",
];

const demoOpportunityNames = [
  "Private-label refrigerated dips",
  "Holiday party tray program",
  "Sous-vide breakfast proteins",
  "Direct-ship family meal bundles",
  "Plant-forward entree expansion",
];

const demoPoNumbers = ["NSG-88241", "NSG-88302", "HTH-44019", "FCM-10284", "CCD-77812"];

const demoSignalImpacts = [
  "Pilot launch requires alternate supplier approval",
  "Commodity increase may compress renewal margin",
  "Cold-chain validation pending for hotter zones",
  "Color variance triggered corrective action request",
];

try {
  const demoAccounts = await prisma.account.findMany({
    where: {
      name: { in: demoAccountNames },
      OR: [
        { contacts: { some: { email: { in: demoContactEmails } } } },
        { opportunities: { some: { name: { in: demoOpportunityNames } } } },
        { orders: { some: { poNumber: { in: demoPoNumbers } } } },
        { signals: { some: { impact: { in: demoSignalImpacts } } } },
      ],
    },
    select: { id: true },
  });

  const accountIds = demoAccounts.map((account) => account.id);
  const accountCleanup =
    accountIds.length > 0
      ? [
          prisma.task.deleteMany({ where: { accountId: { in: accountIds } } }),
          prisma.productionSignal.deleteMany({ where: { accountId: { in: accountIds } } }),
          prisma.contact.deleteMany({ where: { accountId: { in: accountIds } } }),
          prisma.opportunity.deleteMany({ where: { accountId: { in: accountIds } } }),
          prisma.order.deleteMany({ where: { accountId: { in: accountIds } } }),
          prisma.account.deleteMany({ where: { id: { in: accountIds } } }),
        ]
      : [];

  await prisma.$transaction([
    prisma.task.deleteMany({ where: { title: { in: demoTaskTitles } } }),
    prisma.productionSignal.deleteMany({ where: { impact: { in: demoSignalImpacts } } }),
    ...accountCleanup,
  ]);
} finally {
  await prisma.$disconnect();
}
