import { CrmCommandCenter } from "@/components/crm-command-center";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

function iso(value: Date) {
  return value.toISOString();
}

export default async function Home() {
  const [accounts, opportunities, orders, tasks, signals] = await Promise.all([
    prisma.account.findMany({
      include: {
        contacts: true,
        opportunities: true,
        orders: true,
        signals: true,
      },
      orderBy: { annualValue: "desc" },
    }),
    prisma.opportunity.findMany({
      include: { account: true },
      orderBy: { estimatedValue: "desc" },
    }),
    prisma.order.findMany({
      include: { account: true },
      orderBy: { shipDate: "asc" },
      take: 12,
    }),
    prisma.task.findMany({
      include: { account: true },
      orderBy: { dueAt: "asc" },
      take: 10,
    }),
    prisma.productionSignal.findMany({
      include: { account: true },
      orderBy: { dueAt: "asc" },
      take: 10,
    }),
  ]);

  return (
    <CrmCommandCenter
      accounts={accounts.map((account) => ({
        ...account,
        nextReview: iso(account.nextReview),
        createdAt: iso(account.createdAt),
        updatedAt: iso(account.updatedAt),
        contacts: account.contacts.map((contact) => ({
          ...contact,
          createdAt: iso(contact.createdAt),
        })),
        opportunities: account.opportunities.map((opportunity) => ({
          ...opportunity,
          closeDate: iso(opportunity.closeDate),
          createdAt: iso(opportunity.createdAt),
          updatedAt: iso(opportunity.updatedAt),
        })),
        orders: account.orders.map((order) => ({
          ...order,
          shipDate: iso(order.shipDate),
          createdAt: iso(order.createdAt),
        })),
        signals: account.signals.map((signal) => ({
          ...signal,
          dueAt: iso(signal.dueAt),
          createdAt: iso(signal.createdAt),
        })),
      }))}
      opportunities={opportunities.map((opportunity) => ({
        ...opportunity,
        closeDate: iso(opportunity.closeDate),
        createdAt: iso(opportunity.createdAt),
        updatedAt: iso(opportunity.updatedAt),
        account: {
          id: opportunity.account.id,
          name: opportunity.account.name,
          channel: opportunity.account.channel,
          tier: opportunity.account.tier,
          region: opportunity.account.region,
        },
      }))}
      orders={orders.map((order) => ({
        ...order,
        shipDate: iso(order.shipDate),
        createdAt: iso(order.createdAt),
        account: {
          id: order.account.id,
          name: order.account.name,
          channel: order.account.channel,
        },
      }))}
      tasks={tasks.map((task) => ({
        ...task,
        dueAt: iso(task.dueAt),
        createdAt: iso(task.createdAt),
        updatedAt: iso(task.updatedAt),
        account: task.account
          ? {
              id: task.account.id,
              name: task.account.name,
              channel: task.account.channel,
            }
          : null,
      }))}
      signals={signals.map((signal) => ({
        ...signal,
        dueAt: iso(signal.dueAt),
        createdAt: iso(signal.createdAt),
        account: signal.account
          ? {
              id: signal.account.id,
              name: signal.account.name,
              channel: signal.account.channel,
            }
          : null,
      }))}
    />
  );
}
