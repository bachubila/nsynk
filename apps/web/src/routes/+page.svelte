<script lang="ts">
  import Button from "$lib/components/ui/button/button.svelte";
  import Card from "$lib/components/ui/card/card.svelte";
  import Badge from "$lib/components/ui/badge/badge.svelte";
  import Tabs from "$lib/components/ui/tabs/tabs.svelte";
  import TabsList from "$lib/components/ui/tabs/tabs-list.svelte";
  import TabsTrigger from "$lib/components/ui/tabs/tabs-trigger.svelte";
  import TabsContent from "$lib/components/ui/tabs/tabs-content.svelte";
  import { selectedTab } from "$lib/components/ui/tabs/selected.svelte";
  import { onMount } from "svelte";
  import {
    Download
  } from "@lucide/svelte"

  const year = new Date().getFullYear();

  // Initialize tab
  onMount(() => {
    selectedTab.set("push");
  });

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
</script>

<div class="min-h-screen bg-background">
  <!-- Navigation -->
  <nav class="border-b">
    <div class="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
      <div class="flex items-center gap-2">
        <div class="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold">
          N
        </div>
        <span class="text-lg font-semibold tracking-tight">NSYNK</span>
      </div>
      <div class="flex items-center gap-4">
        <a
          href="#docs"
          class="text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          Docs
        </a>
        <a
          href="https://github.com/nsynk/nsynk"
          class="text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          GitHub
        </a>
        <Button size="sm">Get Started</Button>
      </div>
    </div>
  </nav>

  <!-- Hero -->
  <section class="relative overflow-hidden px-4 pt-16">
    <div class="mx-auto max-w-6xl">
      <div class="flex flex-col items-center text-center">
        <Badge variant="secondary" class="mb-6">
          Networked SYNC Kernel
        </Badge>
        <h1 class="max-w-3xl text-4xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
          Sync anything.
          <span class="text-muted-foreground">Anywhere.</span>
        </h1>
        <p class="mt-6 max-w-2xl text-lg text-muted-foreground">
          NSYNK turns a URL into a live, shareable clipboard. Real-time,
          device-to-device synchronization for text and files—no accounts, no
          friction.
        </p>

        <!-- Terminal Demo -->
        <div class="mt-12 w-full max-w-3xl">
          <Tabs value="push">
            <TabsList class="grid w-full grid-cols-2">
              <TabsTrigger value="push">Push</TabsTrigger>
              <TabsTrigger value="get">Get</TabsTrigger>
            </TabsList>

            <TabsContent value="push">
              <div class="overflow-hidden rounded-lg bg-[#0d1117] border">
                <div class="flex items-center gap-2 border-b border-white/10 px-4 py-2">
                  <div class="h-3 w-3 rounded-full bg-red-500/80"></div>
                  <div class="h-3 w-3 rounded-full bg-yellow-500/80"></div>
                  <div class="h-3 w-3 rounded-full bg-green-500/80"></div>
                  <span class="ml-2 text-xs text-white/50">bash</span>
                </div>
                <div class="p-4 font-mono text-sm">
                  <div class="text-white/60"># Push a file</div>
                  <div>
                    <span class="text-[#7ee787]">$</span>
                    <span class="text-white"> nsynk push ./report.pdf</span>
                  </div>
                  <div class="mt-2 text-[#79c0ff]">
                    https://nsynk.net/bright-otter
                  </div>
                  <div class="mt-4 text-white/60"># Or pipe text</div>
                  <div>
                    <span class="text-[#7ee787]">$</span>
                    <span class="text-white">
                      echo "hello world" | nsynk push
                    </span>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="get">
              <div class="overflow-hidden rounded-lg bg-[#0d1117] border">
                <div class="flex items-center gap-2 border-b border-white/10 px-4 py-2">
                  <div class="h-3 w-3 rounded-full bg-red-500/80"></div>
                  <div class="h-3 w-3 rounded-full bg-yellow-500/80"></div>
                  <div class="h-3 w-3 rounded-full bg-green-500/80"></div>
                  <span class="ml-2 text-xs text-white/50">bash</span>
                </div>
                <div class="p-4 font-mono text-sm">
                  <div class="text-white/60"># Download to current dir</div>
                  <div>
                    <span class="text-[#7ee787]">$</span>
                    <span class="text-white">
                      nsynk get https://nsynk.net/bright-otter
                    </span>
                  </div>
                  <div class="mt-2 text-[#a5d6ff]">report.pdf downloaded</div>
                  <div class="mt-4 text-white/60"># Or specify output path</div>
                  <div>
                    <span class="text-[#7ee787]">$</span>
                    <span class="text-white">
                      nsynk get https://nsynk.net/bright-otter ./docs/
                    </span>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>

        <div class="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Button size="lg" class="gap-2">
           <Download class="h-4 w-4" />
            npm install -g nsynk
          </Button>
          <Button variant="outline" size="lg">
            Read the Docs
          </Button>
        </div>
      </div>
    </div>
  </section>

  <!-- Core Concepts -->
  <section class="border-t bg-muted/50 px-4 py-24">
    <div class="mx-auto max-w-6xl">
      <div class="mb-12 text-center">
        <h2 class="text-3xl font-bold tracking-tight">Three Primitives</h2>
        <p class="mt-4 text-muted-foreground">
          Everything in NSYNK builds on these core concepts
        </p>
      </div>

      <div class="grid gap-6 md:grid-cols-3">
        {#each primitives as p}
          <Card class="p-6">
            <div class="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground text-xl font-bold">
              {p.name[0]}
            </div>
            <h3 class="text-lg font-semibold">{p.name}</h3>
            <p class="mt-2 text-sm text-muted-foreground">{p.desc}</p>
          </Card>
        {/each}
      </div>
    </div>
  </section>

  <!-- Features -->
  <section class="px-4 py-24">
    <div class="mx-auto max-w-6xl">
      <div class="mb-12 text-center">
        <h2 class="text-3xl font-bold tracking-tight">Built Different</h2>
        <p class="mt-4 text-muted-foreground">
          Traditional sync tools assume files and folders. NSYNK syncs state.
        </p>
      </div>

      <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {#each features as f}
          <Card class="p-6">
            <div class="mb-4 text-3xl">{f.icon}</div>
            <h3 class="font-semibold">{f.title}</h3>
            <p class="mt-2 text-sm text-muted-foreground">{f.description}</p>
          </Card>
        {/each}
      </div>
    </div>
  </section>

  <!-- Use Cases -->
  <section class="border-t bg-muted/50 px-4 py-24">
    <div class="mx-auto max-w-6xl">
      <div class="grid gap-12 lg:grid-cols-2 lg:items-center">
        <div>
          <h2 class="text-3xl font-bold tracking-tight">Use Cases</h2>
          <p class="mt-4 text-muted-foreground">
            From developer workflows to everyday convenience—NSYNK fits where
            traditional tools don't.
          </p>

          <ul class="mt-8 space-y-4">
            {#each useCases as useCase}
              <li class="flex items-start gap-3">
                <div class="mt-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <svg class="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
                    <path d="M20 6L9 17l-5-5"/>
                  </svg>
                </div>
                <span class="text-sm text-muted-foreground">{useCase}</span>
              </li>
            {/each}
          </ul>
        </div>

        <div class="relative">
          <div class="absolute -inset-4 rounded-2xl bg-gradient-to-r from-primary/20 to-secondary/20 blur-2xl"></div>
          <Card class="relative p-6">
            <div class="space-y-4">
              <div class="flex items-center gap-3 rounded-lg border bg-background p-3">
                <div class="h-10 w-10 rounded-full bg-muted flex items-center justify-center text-lg">📱</div>
                <div class="flex-1">
                  <div class="text-sm font-medium">iPhone 15 Pro</div>
                  <div class="text-xs text-muted-foreground">Connected • 2ms latency</div>
                </div>
                <Badge variant="secondary">active</Badge>
              </div>
              <div class="flex items-center gap-3 rounded-lg border bg-background p-3">
                <div class="h-10 w-10 rounded-full bg-muted flex items-center justify-center text-lg">💻</div>
                <div class="flex-1">
                  <div class="text-sm font-medium">MacBook Air</div>
                  <div class="text-xs text-muted-foreground">Connected • 8ms latency</div>
                </div>
                <Badge variant="secondary">active</Badge>
              </div>
              <div class="flex items-center gap-3 rounded-lg border bg-background p-3">
                <div class="h-10 w-10 rounded-full bg-muted flex items-center justify-center text-lg">🖥️</div>
                <div class="flex-1">
                  <div class="text-sm font-medium">Ubuntu Server</div>
                  <div class="text-xs text-muted-foreground">Connected • 45ms latency</div>
                </div>
                <Badge>syncing</Badge>
              </div>
            </div>
            <div class="mt-4 rounded-lg bg-muted p-3">
              <div class="flex items-center gap-2 text-xs text-muted-foreground">
                <div class="h-2 w-2 animate-pulse rounded-full bg-green-500"></div>
                Slug: bright-otter • 3 stashes • 1 clip item
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  </section>

  <!-- Architecture -->
  <section class="px-4 py-24">
    <div class="mx-auto max-w-6xl">
      <div class="mb-12 text-center">
        <h2 class="text-3xl font-bold tracking-tight">Architecture</h2>
        <p class="mt-4 text-muted-foreground">
          Stateless clients, networked state kernel, real-time replication
        </p>
      </div>

      <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card class="p-6 text-center">
          <div class="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
            <svg class="h-6 w-6 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
              <line x1="8" y1="21" x2="16" y2="21"/>
              <line x1="12" y1="17" x2="12" y2="21"/>
            </svg>
          </div>
          <h3 class="font-semibold">Device</h3>
          <p class="mt-2 text-xs text-muted-foreground">Registers a stash</p>
        </Card>

        <div class="flex items-center justify-center">
          <svg class="h-8 w-8 text-muted-foreground/50 rotate-90 md:rotate-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </div>

        <Card class="p-6 text-center">
          <div class="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
            <svg class="h-6 w-6 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
              <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
            </svg>
          </div>
          <h3 class="font-semibold">Slug</h3>
          <p class="mt-2 text-xs text-muted-foreground">Shared state channel</p>
        </Card>

        <div class="flex items-center justify-center">
          <svg class="h-8 w-8 text-muted-foreground/50 rotate-90 md:rotate-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </div>

        <Card class="p-6 text-center md:col-span-2 lg:col-span-1">
          <div class="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
            <svg class="h-6 w-6 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
            </svg>
          </div>
          <h3 class="font-semibold">Clip Item</h3>
          <p class="mt-2 text-xs text-muted-foreground">Versioned state object</p>
        </Card>
      </div>
    </div>
  </section>

  <!-- Roadmap -->
  <section class="border-t bg-muted/50 px-4 py-24">
    <div class="mx-auto max-w-6xl">
      <div class="mb-12 text-center">
        <h2 class="text-3xl font-bold tracking-tight">Roadmap</h2>
        <p class="mt-4 text-muted-foreground">What's coming next</p>
      </div>

      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {#each [
          { title: "End-to-end encryption", status: "In Progress" },
          { title: "One-time slugs", status: "Planned" },
          { title: "Expiring slugs", status: "Planned" },
          { title: "CLI pipes", status: "In Progress" },
          { title: "Watch mode", status: "Planned" },
          { title: "Background agent", status: "Planned" },
        ] as item}
          <div class="flex items-center justify-between rounded-lg border bg-background p-4">
            <span class="text-sm font-medium">{item.title}</span>
            <Badge variant={item.status === "In Progress" ? "default" : "secondary"}>
              {item.status}
            </Badge>
          </div>
        {/each}
      </div>
    </div>
  </section>

  <!-- CTA -->
  <section class="px-4 py-24">
    <div class="mx-auto max-w-4xl text-center">
      <h2 class="text-3xl font-bold tracking-tight">Ready to sync?</h2>
      <p class="mt-4 text-muted-foreground">
        Join the developers already using NSYNK for frictionless,
        device-to-device synchronization.
      </p>
      <div class="mt-8 flex flex-wrap items-center justify-center gap-4">
        <Button size="lg">Get Started</Button>
        <Button variant="outline" size="lg">View on GitHub</Button>
      </div>
      <p class="mt-6 text-xs text-muted-foreground">
        MIT Licensed • Open Source • Self-hostable
      </p>
    </div>
  </section>

 <!-- Footer -->
  <footer class="border-t px-4 py-12">
    <div class="mx-auto max-w-6xl">
      <div class="grid gap-8 md:grid-cols-4">
        <div>
          <div class="flex items-center gap-2 mb-4">
            <div class="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold">
              N
            </div>
            <span class="text-lg font-semibold tracking-tight">NSYNK</span>
          </div>
          <p class="text-sm text-muted-foreground">
            Networked SYNC Kernel. Real-time, device-to-device synchronization
            for developers.
          </p>
        </div>

        <div>
          <h4 class="font-semibold mb-3">Product</h4>
          <ul class="space-y-2">
            <li>
              <a href="#features" class="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Features
              </a>
            </li>
            <li>
              <a href="#pricing" class="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Pricing
              </a>
            </li>
            <li>
              <a href="#roadmap" class="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Roadmap
              </a>
            </li>
            <li>
              <a href="#changelog" class="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Changelog
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 class="font-semibold mb-3">Developers</h4>
          <ul class="space-y-2">
            <li>
              <a href="#docs" class="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Documentation
              </a>
            </li>
            <li>
              <a href="#api" class="text-sm text-muted-foreground hover:text-foreground transition-colors">
                API Reference
              </a>
            </li>
            <li>
              <a href="#cli" class="text-sm text-muted-foreground hover:text-foreground transition-colors">
                CLI Manual
              </a>
            </li>
            <li>
              <a href="https://github.com/nsynk/nsynk" class="text-sm text-muted-foreground hover:text-foreground transition-colors">
                GitHub
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 class="font-semibold mb-3">Connect</h4>
          <ul class="space-y-2">
            <li>
              <a href="https://twitter.com/nsynk" class="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Twitter
              </a>
            </li>
            <li>
              <a href="https://discord.gg/nsynk" class="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Discord
              </a>
            </li>
            <li>
              <a href="mailto:hello@nsynk.net" class="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Email
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div class="mt-12 pt-8 border-t flex flex-col md:flex-row items-center justify-between gap-4">
        <p class="text-sm text-muted-foreground">
          &copy; {year} NSYNK. Open source under MIT License.
        </p>
        <div class="flex items-center gap-6">
          <a href="#privacy" class="text-sm text-muted-foreground hover:text-foreground transition-colors">
            Privacy
          </a>
          <a href="#terms" class="text-sm text-muted-foreground hover:text-foreground transition-colors">
            Terms
          </a>
        </div>
      </div>
    </div>
  </footer>
</div>