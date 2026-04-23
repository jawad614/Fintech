import "dotenv/config";
import mongoose from "mongoose";
import BlogPost from "./src/models/BlogPost.js";

const posts = [
  {
    title: "Why Businesses Are Moving to ERP Systems",
    slug: "why-businesses-are-moving-to-erp-systems",
    excerpt: "Discover how ERP improves efficiency and decision-making across organizations of every size.",
    content: `ERP systems integrate all core business processes into a single platform, providing real-time visibility and enabling better decision-making.\n\nKey benefits:\n- Streamlined operations across departments\n- Real-time data and analytics\n- Reduced operational costs\n- Improved compliance and reporting`,
    tag: "ERP Strategy",
    author: "FBH Team",
    published: true,
  },
  {
    title: "Benefits of Using Odoo for SMEs",
    slug: "benefits-of-using-odoo-for-smes",
    excerpt: "Learn why Odoo is ideal for growing businesses looking for a flexible, affordable ERP solution.",
    content: `Odoo offers SMEs an unbeatable combination of features and affordability.\n\nWhy SMEs love Odoo:\n- Modular design — start small, scale as you grow\n- Affordable compared to SAP or Oracle\n- 30+ integrated business apps\n- Active global community`,
    tag: "Odoo",
    author: "FBH Team",
    published: true,
  },
  {
    title: "Common ERP Implementation Mistakes",
    slug: "common-erp-implementation-mistakes",
    excerpt: "Avoid costly errors during ERP deployment with these key insights from industry experts.",
    content: `Top mistakes to avoid:\n1. Insufficient planning\n2. Underestimating user training\n3. Poor data migration strategy\n4. Lack of executive buy-in\n5. Choosing the wrong implementation partner`,
    tag: "Implementation",
    author: "FBH Team",
    published: true,
  },
  {
    title: "Digital Transformation Strategies",
    slug: "digital-transformation-strategies",
    excerpt: "How businesses can adapt to modern challenges through technology-driven transformation.",
    content: `Digital transformation is no longer optional. Key strategies:\n- Start with a clear vision and roadmap\n- Focus on customer experience\n- Invest in the right technology stack\n- Leverage data analytics\n- Partner with experienced consultants`,
    tag: "Digital",
    author: "FBH Team",
    published: true,
  },
];

try {
  await mongoose.connect(process.env.MONGO_URI);
  console.log("✅ MongoDB connected");
  await BlogPost.deleteMany({});
  await BlogPost.insertMany(posts);
  console.log(`🌱 ${posts.length} blog posts inserted`);
  await mongoose.disconnect();
  console.log("✅ Done");
  process.exit(0);
} catch (err) {
  console.error("❌ Seed error:", err);
  process.exit(1);
}
