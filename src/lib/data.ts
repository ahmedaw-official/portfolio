export interface Project {
  title: string;
  description: string;
  image: string;
  fallbackImage: string;
  liveUrl?: string;
  repoUrl: string;
}

export const AUDIO_URL = 'https://ka5ztax06w.ufs.sh/f/LRP52qaO07FVJxYx75kgSbtyQpnKa4L1H7YG860OIiRr3gUe';

export const PROJECTS: Project[] = [
  {
    title: 'Meta Pro',
    description: 'Multi-agent AI system using LangGraph, FastAPI, and Supabase to automate content ingestion and playbook generation. Integrated custom guardrails and loop-prevention for reliable, real-time streaming to a React frontend.',
    image: '/assets/meta-pro-thumbnail.png',
    fallbackImage: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    liveUrl: 'https://meta-pro-five.vercel.app/',
    repoUrl: 'https://github.com/ahmedaw-official/meta-pro',
  },
  {
    title: 'Vampter',
    description: 'AI auditor using RAG, multi-agent testing, and FastAPI to detect policy exploits across 400+ platforms. Optimised performance with semantic caching to cut manual review time by 78%.',
    image: '/assets/vampter-thumbnail.jpg',
    fallbackImage: 'https://images.pexels.com/photos/7325498/pexels-photo-7325498.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    liveUrl: 'https://vampter.vercel.app/',
    repoUrl: 'https://github.com/ahmedaw-official/vampter',
  },
  {
    title: 'Shōhai',
    description: 'Enterprise consultancy platform with FastAPI, React, and computer vision to surface operational bottlenecks. Combined automated financial modeling with agentic workflows for real-time ROI tracking.',
    image: '/assets/shohai-thumbnail.png',
    fallbackImage: 'https://images.pexels.com/photos/97080/pexels-photo-97080.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    liveUrl: 'https://shohai.vercel.app/',
    repoUrl: 'https://github.com/ahmedaw-official/shohai',
  },
  {
    title: 'Arugamama',
    description: 'A serverless predictive platform trained on UAE housing data with PyTorch. Delivered ultra-fast inference and automated workflows for generating instant payment schedules and exportable financial PDFs.',
    image: '/assets/arugamama-thumbnail.png',
    fallbackImage: 'https://images.pexels.com/photos/358636/pexels-photo-358636.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    liveUrl: 'https://arugamama.vercel.app/',
    repoUrl: 'https://github.com/yaqoah/arugamama',
  },
  {
    title: 'Vola Vibe',
    description: 'A quantitative finance pipeline using FinBERT, PyTorch, and Pandas to analyze correlations between financial news sentiment and stock index volatility, featuring MLflow experiment tracking.',
    image: '/assets/vola-vibe-thumbnail.png',
    fallbackImage: 'https://images.pexels.com/photos/7947742/pexels-photo-7947742.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    repoUrl: 'https://github.com/ahmedaw-official/vola-vibe',
  },
  {
    title: 'Kogorō',
    description: 'Engineered and deployed a scalable, asynchronous high-performance Telegram bot that integrates Football-API endpoints for dynamic match predictions and player stats, using custom parsing and normalization to deliver low-latency responses to 100k+ concurrent users.',
    image: '/assets/kogoro-thumbnail.png',
    fallbackImage: 'https://images.pexels.com/photos/32285250/pexels-photo-32285250.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    repoUrl: 'https://github.com/ahmedaw-official/kogoro',
  },
];

export interface BlogPost {
  slug: string;
  title: string;
  readTime: string;
  excerpt: string;
  body: string[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'building-multi-agent-systems-with-langgraph',
    title: 'Building Multi-Agent Systems with LangGraph: A Practical Guide',
    readTime: '8 min read',
    excerpt: 'A deep dive into orchestrating LLM agents that plan, reason, and call tools — with code patterns for production reliability.',
    body: ['Multi-agent systems are most useful when each agent has a focused responsibility and the workflow remains observable. The goal is not to add agents for their own sake; it is to make complex work easier to reason about and recover from.', 'LangGraph provides a useful foundation for this because a workflow can be expressed as a durable graph of stateful steps. Planning, retrieval, tool execution, validation, and final response generation can each be modeled as a node with explicit transitions.', 'In production, guardrails matter as much as the model. I use bounded retries, typed state, loop detection, and clear terminal states so that an agent cannot continue spending tokens after the useful work is complete.', 'The result is a system that is easier to test, stream to a frontend, and evolve without turning every prompt change into a risky deployment.'],
  },
  {
    slug: 'vector-search-at-scale-qdrant-vs-pgvector',
    title: 'Vector Search at Scale: Qdrant vs. pgvector in Production',
    readTime: '6 min read',
    excerpt: 'Benchmarking 10M+ embeddings across Qdrant and pgvector — latency, memory, and the trade-offs that actually matter.',
    body: ['Choosing a vector store is less about a universal winner and more about how retrieval fits into the rest of the system. Operational simplicity, filtering, indexing behavior, and failure recovery all matter alongside raw latency.', 'For teams already centered on Postgres, pgvector offers an elegant starting point. Qdrant becomes compelling when high-volume similarity search and retrieval-specific operations deserve their own scaling boundary.', 'The most important optimization is often upstream: clean chunking, stable embedding models, metadata design, and a measured recall target prevent premature infrastructure decisions.'],
  },
  {
    slug: 'designing-resilient-apis',
    title: 'Designing Resilient APIs: Rate Limiting, Caching & Auth Patterns',
    readTime: '5 min read',
    excerpt: 'Engineering a FastAPI gateway that stays up under load — Redis-backed rate limiting, JWT flows, and graceful degradation.',
    body: ['Resilient APIs are designed around failure, not just the happy path. A good gateway makes capacity visible, rejects work early, and gives downstream services enough room to recover.', 'Rate limits should reflect the cost of an operation rather than treating every request as equal. Caching can then protect expensive reads while preserving predictable freshness rules.', 'Authentication, timeouts, idempotency, and structured errors complete the boundary. Together they turn a collection of endpoints into a dependable product surface.'],
  },
  {
    slug: 'serving-pytorch-models-at-scale',
    title: 'From Research to Production: Serving PyTorch Models at Scale',
    readTime: '7 min read',
    excerpt: 'Practical strategies for deploying ML models behind FastAPI — batching, quantization, and monitoring without melting your GPU.',
    body: ['A model is only useful in production when its serving behavior is measurable and predictable. Latency budgets, memory limits, throughput targets, and rollback paths should be defined before tuning the model server.', 'Dynamic batching and quantization can deliver substantial gains, but they must be evaluated against accuracy and tail latency. A fast average response is not enough if p99 latency is unstable.', 'Monitoring should include both infrastructure signals and model behavior. Drift, confidence changes, and input quality often reveal problems before a service-level alert does.'],
  },
  {
    slug: 'structured-outputs-with-langchain',
    title: 'The Art of Prompt Engineering: Structured Outputs with LangChain',
    readTime: '6 min read',
    excerpt: 'How to get reliable, structured data from LLMs using function calling, output parsers, and retry strategies in LangChain.',
    body: ['Structured output is a contract between a model and the rest of an application. The contract should be explicit, validated, and treated as untrusted input at the system boundary.', 'Schemas, constrained tool calls, and targeted retries produce more reliable results than increasingly elaborate prompts alone. When a response fails validation, the retry should explain the specific shape that was missing.'],
  },
  {
    slug: 'docker-for-ml-engineers',
    title: 'Docker for ML Engineers: Slim Images, Fast Builds, Zero Headaches',
    readTime: '5 min read',
    excerpt: 'Multi-stage builds, layer caching, and runtime optimization tricks that shrink your ML container from 8GB to 800MB.',
    body: ['Slim ML images begin with a clear separation between build-time and runtime concerns. Only the artifacts, shared libraries, and model files needed by the serving process should make it into the final image.', 'Layer order, dependency locking, and cache-aware builds make a large difference to iteration speed. The smaller image is a useful outcome, but the larger win is a deployment process that stays repeatable.'],
  },
];
