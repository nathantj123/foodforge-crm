"use client";

import {
  Activity,
  AlertTriangle,
  ArrowRight,
  BadgeCheck,
  BarChart3,
  Check,
  ChefHat,
  Factory,
  Filter,
  Handshake,
  Layers3,
  PackageCheck,
  Plus,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Truck,
  Users,
} from "lucide-react";
import { useMemo, useState } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import clsx from "clsx";
import {
  completeTask,
  createAccount,
  createContact,
  createOpportunity,
  createTask,
  moveOpportunity,
} from "@/app/actions";
import { currency, date, daysUntil, number } from "@/lib/format";

type Contact = {
  id: string;
  name: string;
  role: string;
  email: string;
  phone: string;
  accountId: string;
  createdAt: string;
};

type Opportunity = {
  id: string;
  name: string;
  stage: string;
  priority: string;
  estimatedValue: number;
  confidence: number;
  closeDate: string;
  productLine: string;
  accountId: string;
  createdAt: string;
  updatedAt: string;
  account?: {
    id: string;
    name: string;
    channel: string;
    tier?: string;
    region?: string;
  };
};

type Order = {
  id: string;
  poNumber: string;
  sku: string;
  productLine: string;
  volume: number;
  shipDate: string;
  fulfillment: string;
  revenue: number;
  accountId: string;
  createdAt: string;
  account?: {
    id: string;
    name: string;
    channel: string;
  };
};

type Task = {
  id: string;
  title: string;
  priority: string;
  dueAt: string;
  state: string;
  accountId: string | null;
  createdAt: string;
  updatedAt: string;
  account: {
    id: string;
    name: string;
    channel: string;
  } | null;
};

type ProductionSignal = {
  id: string;
  ingredient: string;
  category: string;
  status: string;
  impact: string;
  dueAt: string;
  accountId: string | null;
  createdAt: string;
  account?: {
    id: string;
    name: string;
    channel: string;
  } | null;
};

type Account = {
  id: string;
  name: string;
  segment: string;
  channel: string;
  tier: string;
  region: string;
  owner: string;
  annualValue: number;
  margin: number;
  riskScore: number;
  status: string;
  certifications: string;
  terms: string;
  nextReview: string;
  createdAt: string;
  updatedAt: string;
  contacts: Contact[];
  opportunities: Opportunity[];
  orders: Order[];
  signals: ProductionSignal[];
};

type Props = {
  accounts: Account[];
  opportunities: Opportunity[];
  orders: Order[];
  tasks: Task[];
  signals: ProductionSignal[];
};

const stages = ["Qualified", "Proposal", "Pilot", "Negotiation", "Won"];
const tabs = ["Command", "Accounts", "Pipeline", "Operations"];

function priorityClass(priority: string) {
  if (priority === "Critical") return "tone-critical";
  if (priority === "High") return "tone-high";
  if (priority === "Medium") return "tone-medium";
  return "tone-low";
}

function statusClass(status: string) {
  if (status === "Escalated" || status === "Expedite") return "tone-critical";
  if (status === "At risk" || status === "Watch") return "tone-high";
  if (status === "Complete") return "tone-low";
  return "tone-good";
}

function stageIndex(stage: string) {
  return Math.max(stages.indexOf(stage), 0);
}

export function CrmCommandCenter({
  accounts,
  opportunities,
  orders,
  tasks,
  signals,
}: Props) {
  const [activeTab, setActiveTab] = useState("Command");
  const [query, setQuery] = useState("");
  const [channel, setChannel] = useState("All");
  const [selectedAccountId, setSelectedAccountId] = useState(accounts[0]?.id ?? "");

  const selectedAccount =
    accounts.find((account) => account.id === selectedAccountId) ?? accounts[0];

  const normalizedQuery = query.trim().toLowerCase();

  const filteredAccounts = useMemo(() => {
    return accounts.filter((account) => {
      const matchesQuery = [
        account.name,
        account.segment,
        account.region,
        account.owner,
        account.certifications,
        account.status,
        ...account.contacts.flatMap((contact) => [
          contact.name,
          contact.role,
          contact.email,
          contact.phone,
        ]),
      ]
        .join(" ")
        .toLowerCase()
        .includes(normalizedQuery);
      const matchesChannel = channel === "All" || account.channel === channel;
      return matchesQuery && matchesChannel;
    });
  }, [accounts, channel, normalizedQuery]);

  const searchResults = useMemo(() => {
    if (!normalizedQuery) return [];

    const accountResults = accounts
      .filter((account) =>
        [account.name, account.segment, account.region, account.owner, account.status]
          .join(" ")
          .toLowerCase()
          .includes(normalizedQuery),
      )
      .map((account) => ({
        id: `account-${account.id}`,
        type: "Account",
        title: account.name,
        detail: `${account.segment} · ${account.region} · ${account.owner}`,
        accountId: account.id,
      }));

    const contactResults = accounts.flatMap((account) =>
      account.contacts
        .filter((contact) =>
          [contact.name, contact.role, contact.email, contact.phone, account.name]
            .join(" ")
            .toLowerCase()
            .includes(normalizedQuery),
        )
        .map((contact) => ({
          id: `contact-${contact.id}`,
          type: "Contact",
          title: contact.name,
          detail: `${contact.role} · ${account.name} · ${contact.email}`,
          accountId: account.id,
        })),
    );

    const opportunityResults = opportunities
      .filter((opportunity) =>
        [
          opportunity.name,
          opportunity.stage,
          opportunity.priority,
          opportunity.productLine,
          opportunity.account?.name,
        ]
          .join(" ")
          .toLowerCase()
          .includes(normalizedQuery),
      )
      .map((opportunity) => ({
        id: `opportunity-${opportunity.id}`,
        type: "Pursuit",
        title: opportunity.name,
        detail: `${opportunity.account?.name ?? "No account"} · ${opportunity.stage} · ${currency(opportunity.estimatedValue)}`,
        accountId: opportunity.accountId,
      }));

    const orderResults = orders
      .filter((order) =>
        [order.poNumber, order.sku, order.productLine, order.fulfillment, order.account?.name]
          .join(" ")
          .toLowerCase()
          .includes(normalizedQuery),
      )
      .map((order) => ({
        id: `order-${order.id}`,
        type: "Order",
        title: order.poNumber,
        detail: `${order.account?.name ?? "No account"} · ${order.productLine} · ${date(order.shipDate)}`,
        accountId: order.accountId,
      }));

    const taskResults = tasks
      .filter((task) =>
        [task.title, task.priority, task.state, task.account?.name]
          .join(" ")
          .toLowerCase()
          .includes(normalizedQuery),
      )
      .map((task) => ({
        id: `task-${task.id}`,
        type: "Task",
        title: task.title,
        detail: `${task.account?.name ?? "Unassigned"} · ${task.priority} · ${date(task.dueAt)}`,
        accountId: task.accountId,
      }));

    return [
      ...accountResults,
      ...contactResults,
      ...opportunityResults,
      ...orderResults,
      ...taskResults,
    ].slice(0, 12);
  }, [accounts, normalizedQuery, opportunities, orders, tasks]);

  const totalRevenue = accounts.reduce((sum, account) => sum + account.annualValue, 0);
  const pipelineValue = opportunities.reduce(
    (sum, opportunity) => sum + opportunity.estimatedValue,
    0,
  );
  const weightedPipeline = opportunities.reduce(
    (sum, opportunity) =>
      sum + opportunity.estimatedValue * (opportunity.confidence / 100),
    0,
  );
  const openTasks = tasks.filter((task) => task.state !== "Complete").length;
  const escalations = signals.filter((signal) => signal.status === "Escalated").length;
  const hasAccounts = accounts.length > 0;
  const accountCountLabel = accounts.length === 1 ? "1 account" : `${accounts.length} accounts`;

  const channelMix = useMemo(() => {
    return ["Retail", "Food service"].map((name) => ({
      name,
      value: accounts
        .filter((account) => account.channel === name)
        .reduce((sum, account) => sum + account.annualValue, 0),
    }));
  }, [accounts]);

  const pipelineTrend = useMemo(() => {
    return stages.map((stage) => ({
      stage,
      value: opportunities
        .filter((opportunity) => opportunity.stage === stage)
        .reduce((sum, opportunity) => sum + opportunity.estimatedValue, 0),
    }));
  }, [opportunities]);

  const portfolioTotal = Math.max(totalRevenue, 1);

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <div className="brand-lockup">
          <div className="brand-mark">
            <Factory size={22} />
          </div>
          <div>
            <strong>FoodForge</strong>
            <span>Manufacturing CRM</span>
          </div>
        </div>

        <nav className="nav-stack" aria-label="Primary">
          {tabs.map((tab) => (
            <button
              className={clsx("nav-item", activeTab === tab && "active")}
              key={tab}
              onClick={() => setActiveTab(tab)}
              type="button"
            >
              {tab === "Command" && <BarChart3 size={18} />}
              {tab === "Accounts" && <Users size={18} />}
              {tab === "Pipeline" && <Handshake size={18} />}
              {tab === "Operations" && <Truck size={18} />}
              <span>{tab}</span>
            </button>
          ))}
        </nav>

        <div className="side-panel">
          <div className="panel-kicker">Portfolio</div>
          <strong>{currency(totalRevenue)}</strong>
          <span>{accounts.length} active customers</span>
          <div className="portfolio-bars">
            {channelMix.map((item) => (
              <div key={item.name}>
                  <span>{item.name}</span>
                  <div>
                  <i style={{ width: `${Math.max((item.value / portfolioTotal) * 100, 4)}%` }} />
                  </div>
                </div>
              ))}
          </div>
        </div>
      </aside>

      <section className="workspace">
        <header className="topbar">
          <div>
            <p className="eyebrow">Retail and food service growth desk</p>
            <h1>Enterprise account command center</h1>
          </div>
          <div className="top-actions">
            <label className="search-box">
              <Search size={17} />
              <input
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search accounts, contacts, orders, tasks"
                value={query}
              />
            </label>
            <button
              className="primary-button top-action-button"
              onClick={() => setActiveTab("Accounts")}
              type="button"
            >
              <Plus size={16} />
              Add account
            </button>
            <div className="segmented" aria-label="Channel filter">
              {["All", "Retail", "Food service"].map((item) => (
                <button
                  className={clsx(channel === item && "selected")}
                  key={item}
                  onClick={() => setChannel(item)}
                  type="button"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </header>

        {normalizedQuery && (
          <section className="search-results" aria-label="Search results">
            <SectionTitle icon={<Search size={19} />} title={`Search results for “${query}”`} />
            {searchResults.length > 0 ? (
              <div className="result-list">
                {searchResults.map((result) => (
                  <button
                    className="result-row"
                    key={result.id}
                    onClick={() => {
                      if (result.accountId) {
                        setSelectedAccountId(result.accountId);
                      }
                      setActiveTab("Accounts");
                    }}
                    type="button"
                  >
                    <span className="status-pill tone-neutral">{result.type}</span>
                    <strong>{result.title}</strong>
                    <small>{result.detail}</small>
                  </button>
                ))}
              </div>
            ) : (
              <p className="empty-copy">No matching records found.</p>
            )}
          </section>
        )}

        <div className="hero-band">
          <div className="hero-copy">
            <span className="status-pill tone-good">
              <Sparkles size={14} /> Live operating view
            </span>
            <h2>{currency(weightedPipeline)} weighted opportunity coverage</h2>
            <p>
              {number(orders.reduce((sum, order) => sum + order.volume, 0))} cases in
              near-term fulfillment across {orders.length} active purchase orders.
            </p>
          </div>
          <div className="visual-mosaic" aria-hidden="true">
            <div className="mosaic-card shelf">
              <span />
              <span />
              <span />
              <span />
            </div>
            <div className="mosaic-card line">
              <i />
              <i />
              <i />
            </div>
            <div className="mosaic-card routing">
              <b />
              <b />
              <b />
            </div>
          </div>
        </div>

        <section className="metric-grid" aria-label="Key metrics">
          <Metric icon={<ShoppingBag size={20} />} label="Annualized book" value={currency(totalRevenue)} delta={accountCountLabel} />
          <Metric icon={<Handshake size={20} />} label="Open pipeline" value={currency(pipelineValue)} delta={`${opportunities.length} pursuits`} />
          <Metric icon={<Activity size={20} />} label="Open work" value={String(openTasks)} delta="customer actions" />
          <Metric icon={<AlertTriangle size={20} />} label="Escalations" value={String(escalations)} delta="ops signals" />
        </section>

        {activeTab === "Command" && !hasAccounts && (
          <section className="command-grid">
            <div className="section-block span-7">
              <EmptyState />
            </div>
            <NewAccountForm className="span-5" />
          </section>
        )}

        {activeTab === "Command" && hasAccounts && (
          <section className="command-grid">
            <div className="section-block span-8">
              <SectionTitle icon={<Layers3 size={19} />} title="Revenue By Stage" />
              <div className="chart-frame">
                <ResponsiveContainer width="100%" height={260}>
                  <AreaChart data={pipelineTrend}>
                    <defs>
                      <linearGradient id="pipeline" x1="0" x2="0" y1="0" y2="1">
                        <stop offset="5%" stopColor="#0f8f62" stopOpacity={0.45} />
                        <stop offset="95%" stopColor="#0f8f62" stopOpacity={0.04} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid stroke="#d9ddd6" strokeDasharray="3 3" />
                    <XAxis dataKey="stage" tickLine={false} axisLine={false} />
                    <YAxis tickFormatter={(value) => currency(Number(value))} tickLine={false} axisLine={false} width={72} />
                    <Tooltip formatter={(value) => currency(Number(value), false)} />
                    <Area dataKey="value" stroke="#0f8f62" strokeWidth={3} fill="url(#pipeline)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="section-block span-4">
              <SectionTitle icon={<ShieldCheck size={19} />} title="Risk Register" />
              <div className="signal-list">
                {signals.map((signal) => (
                  <article className="signal-row" key={signal.id}>
                    <span className={clsx("status-pill", statusClass(signal.status))}>
                      {signal.status}
                    </span>
                    <strong>{signal.ingredient}</strong>
                    <p>{signal.impact}</p>
                    <small>
                      {signal.account?.name ?? "Unassigned"} · {date(signal.dueAt)}
                    </small>
                  </article>
                ))}
              </div>
            </div>

            <div className="section-block span-7">
              <SectionTitle icon={<PackageCheck size={19} />} title="Fulfillment Board" />
              <div className="order-table">
                {orders.map((order) => (
                  <div className="order-row" key={order.id}>
                    <span>{order.poNumber}</span>
                    <strong>{order.account?.name}</strong>
                    <span>{order.productLine}</span>
                    <span>{number(order.volume)} cases</span>
                    <span>{date(order.shipDate)}</span>
                    <span className={clsx("status-pill", statusClass(order.fulfillment))}>
                      {order.fulfillment}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="section-block span-5">
              <SectionTitle icon={<ChefHat size={19} />} title="Channel Mix" />
              <div className="chart-frame short">
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={channelMix}>
                    <CartesianGrid stroke="#d9ddd6" strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="name" tickLine={false} axisLine={false} />
                    <YAxis tickFormatter={(value) => currency(Number(value))} tickLine={false} axisLine={false} width={72} />
                    <Tooltip formatter={(value) => currency(Number(value), false)} />
                    <Bar dataKey="value" fill="#b22a2f" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </section>
        )}

        {activeTab === "Accounts" && (
          <section className="accounts-layout">
            {hasAccounts ? (
              <div className="account-list">
                <SectionTitle icon={<Filter size={19} />} title="Account Book" />
                {filteredAccounts.length === 0 && (
                  <p className="empty-copy">No accounts match the current search and channel filter.</p>
                )}
                {filteredAccounts.map((account) => (
                  <button
                    className={clsx("account-card", selectedAccount?.id === account.id && "selected")}
                    key={account.id}
                    onClick={() => setSelectedAccountId(account.id)}
                    type="button"
                  >
                    <span className="status-pill tone-neutral">{account.channel}</span>
                    <strong>{account.name}</strong>
                    <p>{account.segment} · {account.region}</p>
                    <div>
                      <span>{currency(account.annualValue)}</span>
                      <span>{account.margin}% margin</span>
                      <span>{account.riskScore} risk</span>
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <NewAccountForm />
            )}

            <div className="account-detail">
              {selectedAccount ? (
                <>
                  <div className="detail-header">
                    <div>
                      <p className="eyebrow">{selectedAccount.tier} account</p>
                      <h2>{selectedAccount.name}</h2>
                      <span>{selectedAccount.certifications}</span>
                    </div>
                    <span className="status-pill tone-good">
                      <BadgeCheck size={14} />
                      {selectedAccount.status}
                    </span>
                  </div>
                  <div className="detail-grid">
                    <Info label="Owner" value={selectedAccount.owner} />
                    <Info label="Terms" value={selectedAccount.terms} />
                    <Info label="Next review" value={date(selectedAccount.nextReview)} />
                    <Info label="Annual value" value={currency(selectedAccount.annualValue)} />
                  </div>
                  <div className="contact-strip">
                    {selectedAccount.contacts.length > 0 ? (
                      selectedAccount.contacts.map((contact) => (
                        <article key={contact.id}>
                          <strong>{contact.name}</strong>
                          <span>{contact.role}</span>
                          <small>{contact.email}</small>
                          <small>{contact.phone}</small>
                        </article>
                      ))
                    ) : (
                      <p className="empty-copy">No contacts saved for this account yet.</p>
                    )}
                  </div>
                  <NewContactForm account={selectedAccount} />
                  <div className="mini-section">
                    <SectionTitle icon={<Handshake size={19} />} title="Open Pursuits" />
                    {selectedAccount.opportunities.map((opportunity) => (
                      <div className="compact-row" key={opportunity.id}>
                        <span>{opportunity.name}</span>
                        <strong>{currency(opportunity.estimatedValue)}</strong>
                        <span>{opportunity.stage}</span>
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <EmptyState />
              )}
            </div>

            {hasAccounts && <NewAccountForm />}
          </section>
        )}

        {activeTab === "Pipeline" && (
          <section className="pipeline-board">
            {stages.map((stage) => {
              const stageOpportunities = opportunities.filter(
                (opportunity) => opportunity.stage === stage,
              );
              return (
                <div className="pipeline-column" key={stage}>
                  <div className="column-head">
                    <strong>{stage}</strong>
                    <span>{stageOpportunities.length}</span>
                  </div>
                  {stageOpportunities.map((opportunity) => (
                    <article className="deal-card" key={opportunity.id}>
                      <span className={clsx("status-pill", priorityClass(opportunity.priority))}>
                        {opportunity.priority}
                      </span>
                      <strong>{opportunity.name}</strong>
                      <p>{opportunity.account?.name} · {opportunity.productLine}</p>
                      <div className="deal-value">
                        <span>{currency(opportunity.estimatedValue)}</span>
                        <span>{opportunity.confidence}%</span>
                      </div>
                      <progress value={stageIndex(opportunity.stage) + 1} max={stages.length} />
                      <div className="deal-actions">
                        {stages
                          .filter((candidate) => candidate !== opportunity.stage)
                          .slice(0, 2)
                          .map((candidate) => (
                            <form action={moveOpportunity} key={candidate}>
                              <input name="id" type="hidden" value={opportunity.id} />
                              <input name="stage" type="hidden" value={candidate} />
                              <button type="submit">
                                <ArrowRight size={14} />
                                {candidate}
                              </button>
                            </form>
                          ))}
                      </div>
                    </article>
                  ))}
                </div>
              );
            })}
            {hasAccounts ? (
              <NewOpportunityForm accounts={accounts} />
            ) : (
              <div className="create-panel pipeline-create">
                <SectionTitle icon={<Plus size={19} />} title="New Pursuit" />
                <p className="empty-copy">Add an account before adding pursuits.</p>
              </div>
            )}
          </section>
        )}

        {activeTab === "Operations" && (
          <section className="operations-layout">
            <div className="section-block">
              <SectionTitle icon={<Activity size={19} />} title="Customer Work" />
              <div className="task-list">
                {tasks.map((task) => (
                  <article className={clsx("task-row", task.state === "Complete" && "done")} key={task.id}>
                    <div>
                      <span className={clsx("status-pill", priorityClass(task.priority))}>
                        {task.priority}
                      </span>
                      <strong>{task.title}</strong>
                      <p>{task.account?.name ?? "No account"} · due in {daysUntil(task.dueAt)} days</p>
                    </div>
                    {task.state !== "Complete" && (
                      <form action={completeTask}>
                        <input name="id" type="hidden" value={task.id} />
                        <button className="icon-button" aria-label="Complete task" type="submit">
                          <Check size={17} />
                        </button>
                      </form>
                    )}
                  </article>
                ))}
              </div>
            </div>
            <NewTaskForm accounts={accounts} />
          </section>
        )}
      </section>
    </main>
  );
}

function Metric({
  icon,
  label,
  value,
  delta,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  delta: string;
}) {
  return (
    <article className="metric-card">
      <span>{icon}</span>
      <div>
        <p>{label}</p>
        <strong>{value}</strong>
        <small>{delta}</small>
      </div>
    </article>
  );
}

function SectionTitle({ icon, title }: { icon: React.ReactNode; title: string }) {
  return (
    <div className="section-title">
      <span>{icon}</span>
      <h3>{title}</h3>
    </div>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="info-tile">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  defaultValue,
  required = true,
}: {
  label: string;
  name: string;
  type?: string;
  defaultValue?: string | number;
  required?: boolean;
}) {
  return (
    <label className="field">
      <span>{label}</span>
      <input defaultValue={defaultValue} name={name} required={required} type={type} />
    </label>
  );
}

function Select({
  label,
  name,
  options,
}: {
  label: string;
  name: string;
  options: string[];
}) {
  return (
    <label className="field">
      <span>{label}</span>
      <select name={name}>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}

function NewAccountForm({ className }: { className?: string }) {
  return (
    <form action={createAccount} className={clsx("create-panel", className)}>
      <SectionTitle icon={<Plus size={19} />} title="New Account" />
      <Field label="Name" name="name" />
      <Select label="Channel" name="channel" options={["Retail", "Food service"]} />
      <Field label="Segment" name="segment" required={false} />
      <Select label="Tier" name="tier" options={["Strategic", "Enterprise", "Growth"]} />
      <Field label="Region" name="region" required={false} />
      <Field label="Owner" name="owner" required={false} />
      <Field label="Annual value" name="annualValue" required={false} type="number" />
      <Field label="Margin" name="margin" required={false} type="number" />
      <Field label="Risk score" name="riskScore" required={false} type="number" />
      <Field label="Status" name="status" required={false} />
      <Field label="Certifications" name="certifications" required={false} />
      <Field label="Terms" name="terms" required={false} />
      <Field label="Next review" name="nextReview" required={false} type="date" />
      <button className="primary-button" type="submit">
        <Plus size={16} />
        Add account
      </button>
    </form>
  );
}

function NewContactForm({ account }: { account: Account }) {
  return (
    <form action={createContact} className="inline-create-panel">
      <input name="accountId" type="hidden" value={account.id} />
      <SectionTitle icon={<Plus size={19} />} title="Add Contact" />
      <div className="inline-fields">
        <Field label="Name" name="name" />
        <Field label="Role" name="role" required={false} />
        <Field label="Email" name="email" required={false} type="email" />
        <Field label="Phone" name="phone" required={false} type="tel" />
      </div>
      <button className="primary-button" type="submit">
        <Plus size={16} />
        Add contact
      </button>
    </form>
  );
}

function NewOpportunityForm({ accounts }: { accounts: Account[] }) {
  return (
    <form action={createOpportunity} className="create-panel pipeline-create">
      <SectionTitle icon={<Plus size={19} />} title="New Pursuit" />
      <Field label="Name" name="name" />
      <label className="field">
        <span>Account</span>
        <select name="accountId">
          {accounts.map((account) => (
            <option key={account.id} value={account.id}>
              {account.name}
            </option>
          ))}
        </select>
      </label>
      <Select label="Stage" name="stage" options={stages} />
      <Select label="Priority" name="priority" options={["Critical", "High", "Medium", "Low"]} />
      <Field label="Estimated value" name="estimatedValue" type="number" />
      <Field label="Confidence" name="confidence" type="number" />
      <Field label="Close date" name="closeDate" type="date" />
      <Field label="Product line" name="productLine" />
      <button className="primary-button" type="submit">
        <Plus size={16} />
        Add pursuit
      </button>
    </form>
  );
}

function NewTaskForm({ accounts }: { accounts: Account[] }) {
  return (
    <form action={createTask} className="create-panel">
      <SectionTitle icon={<Plus size={19} />} title="New Action" />
      <Field label="Task" name="title" />
      <label className="field">
        <span>Account</span>
        <select name="accountId">
          <option value="">Unassigned</option>
          {accounts.map((account) => (
            <option key={account.id} value={account.id}>
              {account.name}
            </option>
          ))}
        </select>
      </label>
      <Select label="Priority" name="priority" options={["Critical", "High", "Medium", "Low"]} />
      <Field label="Due date" name="dueAt" type="date" />
      <button className="primary-button" type="submit">
        <Plus size={16} />
        Add action
      </button>
    </form>
  );
}

function EmptyState() {
  return (
    <div className="empty-state">
      <Factory size={34} />
      <strong>No accounts yet</strong>
      <span>Create an account to begin building the operating book.</span>
    </div>
  );
}
