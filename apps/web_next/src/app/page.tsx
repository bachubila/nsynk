"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Download, Check } from "lucide-react";
import Link from "next/link";

const year = new Date().getFullYear();

const features = [
  {
    icon: "⚡",
    title: "Instant Sync",
    description: "Real-time state propagation across all connected devices",
  },
  {
    icon: "🔒",
    title: "Ephemeral by Design",
    description: "Transient data that doesn't clutter your filesystem",
  },
  {
    icon: "🌐",
    title: "URL as API",
    description: "Every slug is a shareable endpoint for any data type",
  },
  {
    icon: "🖥️",
    title: "CLI Native",
    description: "Built for terminals, scripts, and automation pipelines",
  },
];

const useCases = [
  "Copy text from phone → paste on laptop",
  "Send files from servers to your local machine",
  "Share build artifacts between CI stages",
  "One-time secret drops with automatic expiry",
  "Live collaboration buffers for remote teams",
  "Cross-device handoffs without cloud storage",
];

const primitives = [
  { name: "Stash", desc: "A device's private state container" },
  { name: "Slug", desc: "A shared namespace (URL)" },
  { name: "Clip Item", desc: "A piece of synced data (text or file)" },
];

export default function HomePage() {
  return (
    <div className="bg-background min-h-screen">
      {/* Navigation */}
      <nav className="border-b">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <div className="bg-primary text-primary-foreground flex h-8 w-8 items-center justify-center rounded-lg font-bold">
              N
            </div>
            <span className="text-lg font-semibold tracking-tight">NSYNK</span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="#docs"
              className="text-muted-foreground hover:text-foreground text-sm transition-colors"
            >
              Docs
            </a>
            <Link
              href="https://github.com/bachubila/nsynk"
              target="_blank"
              className="text-muted-foreground hover:text-foreground text-sm transition-colors"
            >
              GitHub
            </Link>

            <Button size="sm" asChild>
              <Link href="/stash">Get Started</Link>
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden px-4 py-6">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col items-center text-center">
            <Badge variant="outline">Networked SYNC Kit</Badge>
            <h1 className="text-foreground max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
              Sync anything.
              <span className="text-muted-foreground">Anywhere.</span>
            </h1>
            <p className="text-muted-foreground mt-6 max-w-2xl text-lg">
              NSYNK turns a URL into a live, shareable clipboard. Real-time,
              device-to-device synchronization for text and files—no accounts,
              no friction.
            </p>

            {/* Terminal Demo */}
            <div className="mt-6 w-full max-w-3xl">
              <Tabs defaultValue="push">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="push">Push</TabsTrigger>
                  <TabsTrigger value="get">Get</TabsTrigger>
                </TabsList>

                <TabsContent value="push">
                  <div className="overflow-hidden rounded-lg border bg-[#0d1117]">
                    <div className="flex items-center gap-2 border-b border-white/10 px-4 py-2">
                      <div className="h-3 w-3 rounded-full bg-red-500/80"></div>
                      <div className="h-3 w-3 rounded-full bg-yellow-500/80"></div>
                      <div className="h-3 w-3 rounded-full bg-green-500/80"></div>
                      <span className="ml-2 text-xs text-white/50">bash</span>
                    </div>
                    <div className="p-4 font-mono text-sm">
                      <div className="text-white/60"># Push a file</div>
                      <div>
                        <span className="text-[#7ee787]">$</span>
                        <span className="text-white">
                          {" "}
                          nsynk push ./report.pdf
                        </span>
                      </div>
                      <div className="mt-2 text-[#79c0ff]">
                        https://nsynk.net/bright-otter
                      </div>
                      <div className="mt-4 text-white/60"># Or pipe text</div>
                      <div>
                        <span className="text-[#7ee787]">$</span>
                        <span className="text-white">
                          echo "hello world" | nsynk push
                        </span>
                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="get">
                  <div className="overflow-hidden rounded-lg border bg-[#0d1117]">
                    <div className="flex items-center gap-2 border-b border-white/10 px-4 py-2">
                      <div className="h-3 w-3 rounded-full bg-red-500/80"></div>
                      <div className="h-3 w-3 rounded-full bg-yellow-500/80"></div>
                      <div className="h-3 w-3 rounded-full bg-green-500/80"></div>
                      <span className="ml-2 text-xs text-white/50">bash</span>
                    </div>
                    <div className="p-4 font-mono text-sm">
                      <div className="text-white/60">
                        # Download to current dir
                      </div>
                      <div>
                        <span className="text-[#7ee787]">$</span>
                        <span className="text-white">
                          nsynk get https://nsynk.net/bright-otter
                        </span>
                      </div>
                      <div className="mt-2 text-[#a5d6ff]">
                        report.pdf downloaded
                      </div>
                      <div className="mt-4 text-white/60">
                        # Or specify output path
                      </div>
                      <div>
                        <span className="text-[#7ee787]">$</span>
                        <span className="text-white">
                          nsynk get https://nsynk.net/bright-otter ./docs/
                        </span>
                      </div>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Button size="lg" className="gap-2">
                <Download className="h-4 w-4" />
                npm install -g nsynk
              </Button>
              <Button variant="outline" size="lg">
                Read the Docs
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Core Concepts */}
      <section className="bg-muted/50 border-t px-4 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold tracking-tight">
              Three Primitives
            </h2>
            <p className="text-muted-foreground mt-4">
              Everything in NSYNK builds on these core concepts
            </p>
          </div>

          <div className="mx-auto grid max-w-3xl gap-6 md:grid-cols-2 lg:grid-cols-3">
            {primitives.map((p) => (
              <Card key={p.name} className="p-6">
                <div className="bg-primary text-primary-foreground mb-4 flex h-12 w-12 items-center justify-center rounded-lg text-xl font-bold">
                  {p.name[0]}
                </div>
                <h3 className="text-lg font-semibold">{p.name}</h3>
                <p className="text-muted-foreground mt-2 text-sm">{p.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="px-4 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold tracking-tight">
              Built Different
            </h2>
            <p className="text-muted-foreground mt-4">
              Traditional sync tools assume files and folders. NSYNK syncs
              state.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f) => (
              <Card key={f.title} className="p-6">
                <div className="mb-4 text-3xl">{f.icon}</div>
                <h3 className="font-semibold">{f.title}</h3>
                <p className="text-muted-foreground mt-2 text-sm">
                  {f.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="bg-muted/50 border-t px-4 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="text-3xl font-bold tracking-tight">Use Cases</h2>
              <p className="text-muted-foreground mt-4">
                From developer workflows to everyday convenience—NSYNK fits
                where traditional tools don't.
              </p>

              <ul className="mt-8 space-y-4">
                {useCases.map((useCase) => (
                  <li key={useCase} className="flex items-start gap-3">
                    <div className="bg-primary/10 text-primary mt-1 flex h-5 w-5 items-center justify-center rounded-full">
                      <Check className="h-3 w-3" />
                    </div>
                    <span className="text-muted-foreground text-sm">
                      {useCase}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative">
              <div className="from-primary/20 to-secondary/20 absolute -inset-4 rounded-2xl bg-linear-to-r blur-2xl"></div>
              <Card className="relative p-6">
                <div className="space-y-4">
                  <div className="bg-background flex items-center gap-3 rounded-lg border p-3">
                    <div className="bg-muted flex h-10 w-10 items-center justify-center rounded-full text-lg">
                      📱
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-medium">iPhone 15 Pro</div>
                      <div className="text-muted-foreground text-xs">
                        Connected • 2ms latency
                      </div>
                    </div>
                    <Badge variant="secondary">active</Badge>
                  </div>
                  <div className="bg-background flex items-center gap-3 rounded-lg border p-3">
                    <div className="bg-muted flex h-10 w-10 items-center justify-center rounded-full text-lg">
                      💻
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-medium">MacBook Air</div>
                      <div className="text-muted-foreground text-xs">
                        Connected • 8ms latency
                      </div>
                    </div>
                    <Badge variant="secondary">active</Badge>
                  </div>
                  <div className="bg-background flex items-center gap-3 rounded-lg border p-3">
                    <div className="bg-muted flex h-10 w-10 items-center justify-center rounded-full text-lg">
                      🖥️
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-medium">Ubuntu Server</div>
                      <div className="text-muted-foreground text-xs">
                        Connected • 45ms latency
                      </div>
                    </div>
                    <Badge>syncing</Badge>
                  </div>
                </div>
                <div className="bg-muted mt-4 rounded-lg p-3">
                  <div className="text-muted-foreground flex items-center gap-2 text-xs">
                    <div className="h-2 w-2 animate-pulse rounded-full bg-green-500"></div>
                    Slug: bright-otter • 3 stashes • 1 clip item
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 py-24">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold tracking-tight">Ready to sync?</h2>
          <p className="text-muted-foreground mt-4">
            Join the developers already using NSYNK for frictionless,
            device-to-device synchronization.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button size="lg" asChild>
              <Link href="/stash">Get Started</Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <a
                href="https://github.com/bachubila/nsynk"
                target="_blank"
                rel="noopener noreferrer"
              >
                View on GitHub
              </a>
            </Button>
          </div>
          <p className="text-muted-foreground mt-6 text-xs">
            MIT Licensed • Open Source • Self-hostable
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t px-4 py-12">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-8 md:grid-cols-4">
            <div>
              <div className="mb-4 flex items-center gap-2">
                <div className="bg-primary text-primary-foreground flex h-8 w-8 items-center justify-center rounded-lg font-bold">
                  N
                </div>
                <span className="text-lg font-semibold tracking-tight">
                  NSYNK
                </span>
              </div>
              <p className="text-muted-foreground text-sm">
                Networked SYNC Kit. Real-time, device-to-device synchronization
                for developers.
              </p>
            </div>

            <div>
              <h4 className="mb-3 font-semibold">Product</h4>
              <ul className="space-y-2">
                <li>
                  <a
                    href="#features"
                    className="text-muted-foreground hover:text-foreground text-sm transition-colors"
                  >
                    Features
                  </a>
                </li>
                <li>
                  <a
                    href="#pricing"
                    className="text-muted-foreground hover:text-foreground text-sm transition-colors"
                  >
                    Pricing
                  </a>
                </li>
                <li>
                  <a
                    href="#roadmap"
                    className="text-muted-foreground hover:text-foreground text-sm transition-colors"
                  >
                    Roadmap
                  </a>
                </li>
                <li>
                  <a
                    href="#changelog"
                    className="text-muted-foreground hover:text-foreground text-sm transition-colors"
                  >
                    Changelog
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="mb-3 font-semibold">Developers</h4>
              <ul className="space-y-2">
                <li>
                  <a
                    href="#docs"
                    className="text-muted-foreground hover:text-foreground text-sm transition-colors"
                  >
                    Documentation
                  </a>
                </li>
                <li>
                  <a
                    href="#api"
                    className="text-muted-foreground hover:text-foreground text-sm transition-colors"
                  >
                    API Reference
                  </a>
                </li>
                <li>
                  <a
                    href="#cli"
                    className="text-muted-foreground hover:text-foreground text-sm transition-colors"
                  >
                    CLI Manual
                  </a>
                </li>
                <li>
                  <Link
                    href="https://github.com/bachubila/nsynk"
                    className="text-muted-foreground hover:text-foreground text-sm transition-colors"
                    target="_blank"
                  >
                    GitHub
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="mb-3 font-semibold">Connect</h4>
              <ul className="space-y-2">
                <li>
                  <a
                    href="https://twitter.com/nsynk"
                    className="text-muted-foreground hover:text-foreground text-sm transition-colors"
                  >
                    Twitter
                  </a>
                </li>
                <li>
                  <a
                    href="https://discord.gg/nsynk"
                    className="text-muted-foreground hover:text-foreground text-sm transition-colors"
                  >
                    Discord
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:hello@nsynk.net"
                    className="text-muted-foreground hover:text-foreground text-sm transition-colors"
                  >
                    Email
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t pt-8 md:flex-row">
            <p className="text-muted-foreground text-sm">
              © {year} NSYNK. Open source under MIT License.
            </p>
            <div className="flex items-center gap-6">
              <a
                href="#privacy"
                className="text-muted-foreground hover:text-foreground text-sm transition-colors"
              >
                Privacy
              </a>
              <a
                href="#terms"
                className="text-muted-foreground hover:text-foreground text-sm transition-colors"
              >
                Terms
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
