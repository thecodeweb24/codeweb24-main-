export type ServicePage = {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  intro: string;
  includes: string[];
  process: string[];
  deliverables: string[];
};

export const services: ServicePage[] = [
  {
    slug: "website-development",
    title: "Website Development Company in Ahmedabad",
    shortTitle: "Website Development",
    description: "Responsive, search-accessible business websites designed around clear goals, useful content, and dependable development.",
    intro: "CODEWEB24 develops marketing websites and service websites for businesses that need a clear digital presence. We combine planning, responsive design, development, and launch support in a single practical process.",
    includes: ["Business website planning", "Responsive page development", "Content structure and internal linking", "Forms and lead-generation actions", "Search-engine and performance foundations"],
    process: ["Discovery and requirements", "Information architecture", "Design and responsive implementation", "Testing and launch"],
    deliverables: ["Responsive public pages", "Accessible navigation and forms", "Production deployment support", "Post-launch maintenance options"],
  },
  {
    slug: "e-commerce-development",
    title: "E-Commerce Website Development",
    shortTitle: "E-Commerce Development",
    description: "E-commerce website development for product discovery, secure checkout planning, catalogue management, and maintainable business operations.",
    intro: "We build online stores around the real buying journey, from category discovery and product information to checkout and order management. The exact platform and integrations are selected from the project requirements.",
    includes: ["Product and category architecture", "Responsive catalogue pages", "Cart and checkout integration", "Payment and shipping integration", "Store administration planning"],
    process: ["Catalogue and customer journey review", "Store experience design", "Platform configuration and development", "Checkout and order testing"],
    deliverables: ["Configured storefront", "Product and order workflows", "Payment integration setup", "Content and administrator guidance"],
  },
  {
    slug: "custom-web-applications",
    title: "Custom Web Application Development",
    shortTitle: "Custom Web Applications",
    description: "Purpose-built web applications for dashboards, workflows, internal operations, and unique customer-facing digital products.",
    intro: "Custom web applications should solve a specific operating problem rather than imitate an off-the-shelf template. CODEWEB24 starts with workflows and roles, then develops the smallest practical system that meets the need.",
    includes: ["Requirements and workflow mapping", "Role-based access planning", "Custom dashboards and interfaces", "Database and API development", "Integration with existing systems"],
    process: ["Problem and workflow discovery", "System design and prototyping", "Iterative implementation", "User, security, and launch testing"],
    deliverables: ["Purpose-built application interface", "Application backend and data model", "Deployment and environment setup", "Technical documentation and support options"],
  },
  {
    slug: "business-automation",
    title: "Business Automation Solutions",
    shortTitle: "Business Automation",
    description: "Practical automation for repetitive administrative work, internal handoffs, reporting, notifications, and system integrations.",
    intro: "Automation is most valuable when it removes repeated manual work without hiding exceptions or creating an unreliable process. We identify the trigger, data, approval points, and failure handling before implementation.",
    includes: ["Workflow assessment", "Automated notifications and reminders", "Spreadsheet and database integration", "CRM or operations-system connections", "Reporting dashboards"],
    process: ["Map the existing workflow", "Define triggers and approvals", "Build and test integrations", "Document and monitor the automation"],
    deliverables: ["Configured automation workflow", "Integration endpoints or connectors", "Error and exception handling", "Operating documentation"],
  },
  {
    slug: "ui-ux-branding",
    title: "UI/UX Design and Branding Services",
    shortTitle: "UI/UX & Branding",
    description: "Clear interface design and consistent visual systems for websites, applications, products, and digital brand experiences.",
    intro: "UI/UX work for CODEWEB24 begins with the user's task and the business goal. Visual decisions support readability, usability, trust, and efficient implementation across screens and devices.",
    includes: ["Interface and usability review", "Wireframes and interface design", "Responsive design systems", "Component libraries", "Visual brand application"],
    process: ["Content and usability discovery", "Low-fidelity structure", "Visual interface design", "Responsive review and implementation"],
    deliverables: ["Defined page or product screens", "Reusable design components", "Responsive design specifications", "Implementation-ready assets"],
  },
  {
    slug: "hosting-maintenance",
    title: "Website Hosting and Maintenance",
    shortTitle: "Hosting & Maintenance",
    description: "Website hosting support, updates, backups, monitoring, and ongoing maintenance agreed for your production environment.",
    intro: "A website needs a clear operating plan after launch. Maintenance can include deployment support, updates, content changes, backups, monitoring, and security checks based on the agreed scope.",
    includes: ["Hosting environment review", "Deployment and backup planning", "Software and dependency updates", "Form and availability checks", "Routine content or feature changes"],
    process: ["Audit the current setup", "Agree maintenance priorities", "Configure operational checks", "Review and improve on an agreed schedule"],
    deliverables: ["Hosting or deployment recommendations", "Backup and recovery approach", "Maintenance checklist", "Change request process"],
  },
  {
    slug: "industry-solutions",
    title: "Industry Solutions and Digital Systems",
    shortTitle: "Industry Solutions",
    description: "Digital solutions tailored to a business's workflow, customer journey, operational rules, and service model.",
    intro: "Industry solutions are defined around an organization's actual process rather than a generic feature list. CODEWEB24 can assess websites, customer portals, internal tools, integrations, and reporting needs.",
    includes: ["Requirement and process discovery", "Customer and staff journey mapping", "Custom portals or management tools", "Third-party integrations", "Launch and operating support"],
    process: ["Stakeholder and process discovery", "Solution scope and architecture", "Design and implementation", "Training and launch"],
    deliverables: ["Documented solution scope", "Configured digital system", "Integration and access setup", "Support and improvement plan"],
  },
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}
