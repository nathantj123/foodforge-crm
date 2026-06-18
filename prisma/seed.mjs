import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const day = (value) => new Date(value);

const accounts = [
  {
    name: "Northstar Grocers",
    segment: "Retail grocery",
    channel: "Retail",
    tier: "Strategic",
    region: "Midwest",
    owner: "Maya Singh",
    annualValue: 4200000,
    margin: 21.4,
    riskScore: 18,
    status: "Expansion",
    certifications: "SQF, Non-GMO, Kosher",
    terms: "Net 45",
    nextReview: day("2026-07-14"),
    contacts: [
      { name: "Evelyn Carter", role: "VP Merchandising", email: "evelyn.carter@northstar.example", phone: "(312) 555-0184" },
      { name: "Jon Bell", role: "Category Manager", email: "jon.bell@northstar.example", phone: "(312) 555-0118" },
    ],
    opportunities: [
      {
        name: "Private-label refrigerated dips",
        stage: "Pilot",
        priority: "High",
        estimatedValue: 960000,
        confidence: 71,
        closeDate: day("2026-08-19"),
        productLine: "Chilled dips",
      },
      {
        name: "Holiday party tray program",
        stage: "Qualified",
        priority: "Medium",
        estimatedValue: 680000,
        confidence: 52,
        closeDate: day("2026-09-04"),
        productLine: "Ready-to-eat trays",
      },
    ],
    orders: [
      {
        poNumber: "NSG-88241",
        sku: "RD-12-MED",
        productLine: "Mediterranean hummus",
        volume: 18400,
        shipDate: day("2026-06-25"),
        fulfillment: "On track",
        revenue: 177900,
      },
      {
        poNumber: "NSG-88302",
        sku: "SL-18-KIT",
        productLine: "Salad kits",
        volume: 9700,
        shipDate: day("2026-06-28"),
        fulfillment: "At risk",
        revenue: 134500,
      },
    ],
    signals: [
      {
        ingredient: "Organic chickpeas",
        category: "Supply",
        status: "Watch",
        impact: "Pilot launch requires alternate supplier approval",
        dueAt: day("2026-06-24"),
      },
    ],
  },
  {
    name: "Harvest Table Hospitality",
    segment: "National food service",
    channel: "Food service",
    tier: "Enterprise",
    region: "National",
    owner: "Theo Alvarez",
    annualValue: 6100000,
    margin: 18.2,
    riskScore: 24,
    status: "Renewal",
    certifications: "SQF, Halal, Gluten-free line",
    terms: "Net 60",
    nextReview: day("2026-07-02"),
    contacts: [
      { name: "Nina Price", role: "Director of Procurement", email: "nina.price@harvesttable.example", phone: "(646) 555-0148" },
      { name: "Andre Flores", role: "Culinary Innovation", email: "andre.flores@harvesttable.example", phone: "(646) 555-0177" },
    ],
    opportunities: [
      {
        name: "Sous-vide breakfast proteins",
        stage: "Negotiation",
        priority: "Critical",
        estimatedValue: 1450000,
        confidence: 83,
        closeDate: day("2026-07-22"),
        productLine: "Sous-vide proteins",
      },
    ],
    orders: [
      {
        poNumber: "HTH-44019",
        sku: "SV-04-EGG",
        productLine: "Egg bites",
        volume: 42800,
        shipDate: day("2026-06-22"),
        fulfillment: "On track",
        revenue: 326400,
      },
    ],
    signals: [
      {
        ingredient: "Cage-free liquid egg",
        category: "Cost",
        status: "Escalated",
        impact: "Commodity increase may compress renewal margin",
        dueAt: day("2026-06-21"),
      },
    ],
  },
  {
    name: "FreshCart Marketplaces",
    segment: "E-commerce grocery",
    channel: "Retail",
    tier: "Growth",
    region: "West",
    owner: "Priya Morgan",
    annualValue: 2500000,
    margin: 26.8,
    riskScore: 11,
    status: "Launch",
    certifications: "SQF, Organic, Vegan",
    terms: "Net 30",
    nextReview: day("2026-07-29"),
    contacts: [
      { name: "Luis Nakamura", role: "Marketplace Lead", email: "luis.nakamura@freshcart.example", phone: "(415) 555-0198" },
    ],
    opportunities: [
      {
        name: "Direct-ship family meal bundles",
        stage: "Proposal",
        priority: "High",
        estimatedValue: 820000,
        confidence: 66,
        closeDate: day("2026-08-07"),
        productLine: "Meal solutions",
      },
    ],
    orders: [
      {
        poNumber: "FCM-10284",
        sku: "MB-06-FAM",
        productLine: "Family meal bundles",
        volume: 6200,
        shipDate: day("2026-06-26"),
        fulfillment: "On track",
        revenue: 218600,
      },
    ],
    signals: [
      {
        ingredient: "Insulated shipper",
        category: "Packaging",
        status: "Watch",
        impact: "Cold-chain validation pending for hotter zones",
        dueAt: day("2026-06-30"),
      },
    ],
  },
  {
    name: "Campus & Co. Dining",
    segment: "Contract dining",
    channel: "Food service",
    tier: "Strategic",
    region: "Southeast",
    owner: "Maya Singh",
    annualValue: 3400000,
    margin: 19.6,
    riskScore: 32,
    status: "Service recovery",
    certifications: "SQF, Allergen-control program",
    terms: "Net 45",
    nextReview: day("2026-06-27"),
    contacts: [
      { name: "Rosa Grant", role: "Regional Supply Chain", email: "rosa.grant@campusco.example", phone: "(404) 555-0152" },
    ],
    opportunities: [
      {
        name: "Plant-forward entree expansion",
        stage: "Qualified",
        priority: "Medium",
        estimatedValue: 510000,
        confidence: 47,
        closeDate: day("2026-08-28"),
        productLine: "Plant-forward entrees",
      },
    ],
    orders: [
      {
        poNumber: "CCD-77812",
        sku: "PF-22-BWL",
        productLine: "Grain bowls",
        volume: 12100,
        shipDate: day("2026-06-23"),
        fulfillment: "Expedite",
        revenue: 162300,
      },
    ],
    signals: [
      {
        ingredient: "Roasted vegetables",
        category: "Quality",
        status: "Escalated",
        impact: "Color variance triggered corrective action request",
        dueAt: day("2026-06-20"),
      },
    ],
  },
];

const tasks = [
  {
    title: "Send revised margin bridge to Harvest Table",
    priority: "Critical",
    dueAt: day("2026-06-20"),
    state: "Open",
    accountName: "Harvest Table Hospitality",
  },
  {
    title: "Schedule Northstar plant walk-through for category team",
    priority: "High",
    dueAt: day("2026-06-24"),
    state: "Open",
    accountName: "Northstar Grocers",
  },
  {
    title: "Upload FreshCart thermal lane validation packet",
    priority: "Medium",
    dueAt: day("2026-06-28"),
    state: "Open",
    accountName: "FreshCart Marketplaces",
  },
  {
    title: "Close corrective action loop with Campus & Co.",
    priority: "Critical",
    dueAt: day("2026-06-21"),
    state: "Open",
    accountName: "Campus & Co. Dining",
  },
];

async function main() {
  for (const account of accounts) {
    const { contacts, opportunities, orders, signals, ...accountData } = account;
    const savedAccount = await prisma.account.upsert({
      where: { name: account.name },
      update: accountData,
      create: accountData,
    });

    await prisma.contact.deleteMany({ where: { accountId: savedAccount.id } });
    await prisma.opportunity.deleteMany({ where: { accountId: savedAccount.id } });
    await prisma.order.deleteMany({ where: { accountId: savedAccount.id } });
    await prisma.productionSignal.deleteMany({ where: { accountId: savedAccount.id } });

    await prisma.contact.createMany({
      data: contacts.map((contact) => ({ ...contact, accountId: savedAccount.id })),
    });
    await prisma.opportunity.createMany({
      data: opportunities.map((opportunity) => ({ ...opportunity, accountId: savedAccount.id })),
    });
    await prisma.order.createMany({
      data: orders.map((order) => ({ ...order, accountId: savedAccount.id })),
    });
    await prisma.productionSignal.createMany({
      data: signals.map((signal) => ({ ...signal, accountId: savedAccount.id })),
    });
  }

  await prisma.task.deleteMany();
  for (const task of tasks) {
    const account = await prisma.account.findUnique({ where: { name: task.accountName } });
    await prisma.task.create({
      data: {
        title: task.title,
        priority: task.priority,
        dueAt: task.dueAt,
        state: task.state,
        accountId: account?.id,
      },
    });
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
