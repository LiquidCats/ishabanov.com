import type { Project } from "@/types/content";

export const projects = [
  {
    name: "hive",
    description:
      "GitOps for Docker Swarm. Manages swarm nodes and the Git repositories a cluster deploys from, with passkey sign-in and role-based access.",
    technologies: ["Go", "Docker Swarm", "SQLite", "WebAuthn", "Vue"],
    repository: "https://github.com/LiquidCats/hive",
    status: "Active",
    flow: ["Git repository", "hive", "Swarm manager", "Nodes"],
  },
  {
    name: "paw",
    description:
      "Monorepo for cryptocurrency services: an exchange-rate service and a watcher for on-chain events.",
    technologies: ["Go", "gRPC", "PostgreSQL", "Redis"],
    repository: "https://github.com/LiquidCats/paw",
    status: "Active",
  },
  {
    name: "libraries",
    description:
      "Independent Go modules shared across services: graceful shutdown, an autoscaling worker pool, a typed JSON-RPC 2.0 client, transaction managers, and an EVM calldata decoder that needs no ABI or node.",
    technologies: ["Go", "JSON-RPC", "EVM", "PostgreSQL"],
    repository: "https://github.com/LiquidCats/libraries",
    status: "Active",
  },
  {
    name: "sidecar",
    description:
      "A development container that starts on a new machine with one command. Ships Go, Node.js and Rust toolchains, with optional databases and Kafka.",
    technologies: ["Docker", "Shell", "Kafka"],
    repository: "https://github.com/LiquidCats/sidecar",
    status: "Active",
  },
] satisfies readonly Project[];
