"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Area, AreaChart, Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { TrendingUp, Users, Heart, DollarSign, Globe, Clock } from "lucide-react"

const awarenessData = [
  { month: "Jan", uv: 12500 },
  { month: "Feb", uv: 15800 },
  { month: "Mar", uv: 18200 },
  { month: "Apr", uv: 22100 },
  { month: "May", uv: 26800 },
  { month: "Jun", uv: 31200 },
]

const engagementData = [
  { month: "Jan", readTime: 3.2 },
  { month: "Feb", readTime: 3.8 },
  { month: "Mar", readTime: 4.1 },
  { month: "Apr", readTime: 4.5 },
  { month: "May", readTime: 5.2 },
  { month: "Jun", readTime: 5.8 },
]

const advocacyData = [
  { action: "Petitions", count: 1240 },
  { action: "Donations", count: 856 },
  { action: "Shares", count: 2180 },
  { action: "Letters", count: 432 },
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8 text-center">
          <h1 className="mb-2 text-4xl font-bold tracking-tight text-balance">Voice Without Borders</h1>
          <p className="text-muted-foreground text-balance">
            Complete impact overview across awareness, engagement, and advocacy
          </p>
        </div>

        <section className="mb-12">
          <div className="mb-6">
            <h2 className="mb-1 text-2xl font-semibold flex items-center gap-2">
              <Globe className="h-6 w-6 text-primary" />
              Awareness
            </h2>
            <p className="text-sm text-muted-foreground">Tracking reach and visibility</p>
          </div>

          <div className="grid gap-4 md:grid-cols-4 mb-6">
            <Card>
              <CardHeader className="pb-2">
                <CardDescription>
                  Unique Visitors <span className="text-[10px]">(App Analytics)</span>
                </CardDescription>
                <CardTitle className="text-3xl">31.2K</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-1 text-xs text-primary">
                  <TrendingUp className="h-3 w-3" />
                  <span>+16.4% from last month</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardDescription>
                  Awareness Index <span className="text-[10px]">(Survey Data)</span>
                </CardDescription>
                <CardTitle className="text-3xl">8.2</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-1 text-xs text-primary">
                  <TrendingUp className="h-3 w-3" />
                  <span>+0.8 from last month</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardDescription>
                  Countries Reached <span className="text-[10px]">(App Analytics)</span>
                </CardDescription>
                <CardTitle className="text-3xl">47</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-1 text-xs text-primary">
                  <TrendingUp className="h-3 w-3" />
                  <span>+3 new countries</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardDescription>
                  Growth Rate <span className="text-[10px]">(App Analytics)</span>
                </CardDescription>
                <CardTitle className="text-3xl">149%</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-xs text-muted-foreground">6-month growth</div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>
                Unique Visitors Trend <span className="text-sm font-normal text-muted-foreground">(App Analytics)</span>
              </CardTitle>
              <CardDescription>Monthly growth over the past 6 months</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={{
                  uv: {
                    label: "Unique Visitors",
                    color: "hsl(var(--primary))",
                  },
                }}
                className="h-[300px]"
              >
                <AreaChart data={awarenessData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis dataKey="month" className="text-xs" />
                  <YAxis className="text-xs" />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Area
                    type="monotone"
                    dataKey="uv"
                    stroke="var(--color-uv)"
                    fill="var(--color-uv)"
                    fillOpacity={0.2}
                    strokeWidth={2}
                  />
                </AreaChart>
              </ChartContainer>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <div className="mb-6">
            <h2 className="mb-1 text-2xl font-semibold flex items-center gap-2">
              <Users className="h-6 w-6 text-secondary" />
              Engagement & Solidarity
            </h2>
            <p className="text-sm text-muted-foreground">Measuring connection and interaction</p>
          </div>

          <div className="grid gap-4 md:grid-cols-4 mb-6">
            <Card>
              <CardHeader className="pb-2">
                <CardDescription>
                  Avg Read Time <span className="text-[10px]">(App Analytics)</span>
                </CardDescription>
                <CardTitle className="text-3xl">5.8m</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-1 text-xs text-secondary">
                  <TrendingUp className="h-3 w-3" />
                  <span>+11.5% from last month</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardDescription>
                  MSE Score <span className="text-[10px]">(Survey Data)</span>
                </CardDescription>
                <CardTitle className="text-3xl">7.8</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-1 text-xs text-secondary">
                  <TrendingUp className="h-3 w-3" />
                  <span>+0.6 from last month</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardDescription>
                  Story Completions <span className="text-[10px]">(App Analytics)</span>
                </CardDescription>
                <CardTitle className="text-3xl">68%</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-1 text-xs text-secondary">
                  <TrendingUp className="h-3 w-3" />
                  <span>+5% from last month</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardDescription>
                  Active Readers <span className="text-[10px]">(App Analytics)</span>
                </CardDescription>
                <CardTitle className="text-3xl">18.2K</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-xs text-muted-foreground">Monthly active</div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>
                Average Read Time Trend{" "}
                <span className="text-sm font-normal text-muted-foreground">(App Analytics)</span>
              </CardTitle>
              <CardDescription>Growing engagement depth over time</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={{
                  readTime: {
                    label: "Read Time (minutes)",
                    color: "hsl(var(--secondary))",
                  },
                }}
                className="h-[300px]"
              >
                <AreaChart data={engagementData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis dataKey="month" className="text-xs" />
                  <YAxis className="text-xs" />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Area
                    type="monotone"
                    dataKey="readTime"
                    stroke="var(--color-readTime)"
                    fill="var(--color-readTime)"
                    fillOpacity={0.2}
                    strokeWidth={2}
                  />
                </AreaChart>
              </ChartContainer>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <div className="mb-6">
            <h2 className="mb-1 text-2xl font-semibold flex items-center gap-2">
              <Heart className="h-6 w-6 text-accent" />
              Advocacy & Impact
            </h2>
            <p className="text-sm text-muted-foreground">Driving real-world change</p>
          </div>

          <div className="grid gap-4 md:grid-cols-4 mb-6">
            <Card>
              <CardHeader className="pb-2">
                <CardDescription>
                  Advocacy CR <span className="text-[10px]">(App Analytics)</span>
                </CardDescription>
                <CardTitle className="text-3xl">12.4%</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-1 text-xs text-accent">
                  <TrendingUp className="h-3 w-3" />
                  <span>+2.1% from last month</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardDescription>
                  Donation Volume <span className="text-[10px]">(Payment Gateway)</span>
                </CardDescription>
                <CardTitle className="text-3xl">$42.8K</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-1 text-xs text-accent">
                  <DollarSign className="h-3 w-3" />
                  <span>+18.2% from last month</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardDescription>
                  Donation CR <span className="text-[10px]">(Payment Gateway)</span>
                </CardDescription>
                <CardTitle className="text-3xl">2.7%</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-1 text-xs text-accent">
                  <TrendingUp className="h-3 w-3" />
                  <span>+0.4% from last month</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardDescription>
                  Total Actions <span className="text-[10px]">(App Analytics)</span>
                </CardDescription>
                <CardTitle className="text-3xl">4.7K</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-xs text-muted-foreground">This month</div>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>
                  Actions Breakdown <span className="text-sm font-normal text-muted-foreground">(App Analytics)</span>
                </CardTitle>
                <CardDescription>Distribution of advocacy actions taken</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer
                  config={{
                    count: {
                      label: "Actions",
                      color: "hsl(var(--accent))",
                    },
                  }}
                  className="h-[250px]"
                >
                  <BarChart data={advocacyData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                    <XAxis type="number" className="text-xs" />
                    <YAxis dataKey="action" type="category" className="text-xs" width={80} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar dataKey="count" fill="var(--color-count)" radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ChartContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>
                  Impact Snapshot{" "}
                  <span className="text-sm font-normal text-muted-foreground">(Survey Data & App Analytics)</span>
                </CardTitle>
                <CardDescription>Real-world outcomes this quarter</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                      <Globe className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <div className="font-semibold">Communities Reached</div>
                      <div className="text-2xl font-bold">127</div>
                      <div className="text-xs text-muted-foreground">Across 47 countries</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-secondary/10">
                      <Users className="h-5 w-5 text-secondary" />
                    </div>
                    <div>
                      <div className="font-semibold">Lives Impacted</div>
                      <div className="text-2xl font-bold">8,400+</div>
                      <div className="text-xs text-muted-foreground">Direct beneficiaries</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10">
                      <Heart className="h-5 w-5 text-accent" />
                    </div>
                    <div>
                      <div className="font-semibold">Policy Changes</div>
                      <div className="text-2xl font-bold">3</div>
                      <div className="text-xs text-muted-foreground">Influenced this quarter</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        <div className="rounded-lg border bg-card p-4 text-center text-sm text-muted-foreground">
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <span className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              Weekly auto-refresh
            </span>
            <span>•</span>
            <span>Monthly board snapshot</span>
            <span>•</span>
            <span>Quarterly impact deck</span>
          </div>
        </div>
      </div>
    </div>
  )
}
