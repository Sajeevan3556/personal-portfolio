type Project = {
  domain: string;
  title: string;
  overview: string;
  challenge: string;
  approach: string;
  role: string;
  lesson: string;
  stack: string[];
  diagram?: { src: string; alt: string; caption: string };
};

export const projects: Project[] = [
  {
    domain: "Digital Assets",
    title: "Asset Tokenization & Settlement",
    overview:
      "Real-world asset tokenization, from asset lifecycle and position management to delivery-versus-payment (DvP) settlement.",
    challenge:
      "Keep asset positions and settlement status consistent across asynchronous financial workflows and blockchain integrations.",
    approach:
      "Design transaction workflows around idempotency, retry handling, reconciliation and failure recovery when an external transaction is delayed or fails.",
    role: "Led architecture and design reviews for tokenization, asset lifecycle, position management and DvP settlement. Reviewed Ethereum/EVM, Fireblocks MPC, AWS KMS signing, RPC provider and secure webhook integrations.",
    lesson:
      "Define recovery and reconciliation alongside the normal settlement path.",
    stack: ["Ethereum / EVM", "Hyperledger Besu", "Fireblocks MPC", "AWS KMS"],
  },
  {
    domain: "Financial Technology",
    title: "Real-Time Risk & Collateral",
    overview:
      "Financial risk calculations, collateral workflows and real-time platform updates.",
    challenge:
      "Deliver timely calculations while supporting financial consistency and incident recovery.",
    approach:
      "Use event-driven services, real-time WebSocket delivery and Redis caching.",
    role: "Designed backend services for real-time risk calculations and led technical design for risk and collateral management workflows.",
    lesson:
      "Treat cache behavior and production troubleshooting as part of the design.",
    stack: ["Spring Boot", "Apache Kafka", "Redis"],
  },
  {
    domain: "Digital Assets",
    title: "Institutional Staking",
    overview:
      "Staking workflows for institutional platforms, including blockchain transaction processing, validator monitoring and financial consistency.",
    challenge:
      "Keep financial state consistent when blockchain transactions and validator updates are processed asynchronously.",
    approach:
      "Track blockchain transaction outcomes and validator status as part of the staking workflow. Account for delayed updates and production failures in the workflow design.",
    role: "Led technical design for institutional staking workflows, including blockchain transaction processing and validator monitoring.",
    lesson:
      "Define how staking workflows handle pending transactions and delayed validator updates.",
    stack: [
      "Blockchain transactions",
      "Validator monitoring",
      "Financial consistency",
    ],
  },
  {
    domain: "Enterprise Transportation",
    title: "Carhire Modernization",
    overview:
      "Modernized railway financial processing, including carhire calculations, earnings audits and claims.",
    challenge:
      "Support automated calculations alongside operational reporting and review.",
    approach:
      "Build Java enterprise features for financial processing, analytics and dashboards.",
    role: "Developed processing features, audits, claims and operational reporting.",
    lesson:
      "Make the outputs of automated calculations available for audit and operational review.",
    stack: ["Java", "Spring", "Hibernate", "Struts"],
  },
  {
    domain: "Enterprise Transportation",
    title: "Railway Operations",
    overview:
      "Backend services for locomotive engineers and yard managers working with trains, yards and work orders.",
    challenge: "Support mobile workflows under intermittent connectivity.",
    approach: "Integrate Couchbase for online and offline transaction support.",
    role: "Built Spring Boot services and improved unit tests and code quality.",
    lesson:
      "Account for offline operation when defining mobile transaction behavior.",
    stack: ["Spring Boot", "Couchbase"],
  },
];
