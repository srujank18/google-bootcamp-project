export default function Playground() {
  return (
    <main className="max-w-[1120px] mx-auto px-6 py-12 pt-28">
      {/* Header */}
      <header className="mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-secondary-fixed text-on-secondary-fixed-variant rounded-full text-label-sm mb-4">
          <span className="material-symbols-outlined text-[18px]">science</span>
          DATA PLAYGROUND
        </div>
        <h1 className="text-h1 text-on-surface mb-4">Insights &amp; Technical Labs</h1>
        <p className="text-body-lg text-on-surface-variant max-w-2xl">
          A sandbox for exploring data structures, streaming pipelines, and analytical storytelling. Where engineering meets exploration.
        </p>
      </header>

      {/* Bento Grid */}
      <section className="mb-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Large Analytics Card */}
          <div className="md:col-span-8 bg-surface-container-lowest p-8 rounded-xl elevation-l1 border border-outline-variant group hover:translate-y-[-2px] transition-all">
            <div className="flex justify-between items-start mb-8">
              <div>
                <h3 className="text-h3 mb-2">Real-time Ingestion Metrics</h3>
                <p className="text-on-surface-variant text-label-sm">System latency across global nodes (last 24h)</p>
              </div>
              <span className="text-primary material-symbols-outlined text-[32px]">query_stats</span>
            </div>
            <div className="h-64 flex items-end gap-2 mb-6">
              {[40, 65, 55, 90, 75, 85, 45, 60, 95, 70].map((h, i) => (
                <div
                  key={i}
                  className="w-full bg-primary-fixed-dim rounded-t-sm hover:bg-primary transition-colors"
                  style={{ height: `${h}%` }}
                ></div>
              ))}
            </div>
            <div className="flex flex-wrap gap-4 pt-6 border-t border-outline-variant">
              <div className="flex flex-col">
                <span className="text-label-sm text-on-surface-variant">Avg. Latency</span>
                <span className="text-h3 text-primary">124ms</span>
              </div>
              <div className="flex flex-col border-l border-outline-variant pl-4">
                <span className="text-label-sm text-on-surface-variant">P99 Success</span>
                <span className="text-h3 text-tertiary">99.8%</span>
              </div>
              <div className="flex flex-col border-l border-outline-variant pl-4">
                <span className="text-label-sm text-on-surface-variant">Throughput</span>
                <span className="text-h3 text-secondary">4.2k/s</span>
              </div>
            </div>
          </div>

          {/* Pipeline Health Card */}
          <div className="md:col-span-4 bg-primary text-on-primary p-8 rounded-xl elevation-l1 flex flex-col justify-between">
            <div>
              <span className="material-symbols-outlined text-[40px] mb-4">database</span>
              <h3 className="text-h3 leading-tight mb-4">Pipeline Health Summary</h3>
              <p className="text-on-primary-container text-body-md opacity-80">
                Monitoring current health of all active Spark clusters and Airflow DAGs.
              </p>
            </div>
            <div className="space-y-3 mt-8">
              <div className="flex justify-between items-center bg-white/10 p-3 rounded-lg">
                <span className="text-label-sm">Active Nodes</span>
                <span className="font-bold">12 / 12</span>
              </div>
              <div className="flex justify-between items-center bg-white/10 p-3 rounded-lg">
                <span className="text-label-sm">Memory Usage</span>
                <span className="font-bold">64%</span>
              </div>
              <div className="flex justify-between items-center bg-white/10 p-3 rounded-lg">
                <span className="text-label-sm">Uptime</span>
                <span className="font-bold">14d 2h</span>
              </div>
            </div>
          </div>

          {/* Schemas Card */}
          <div className="md:col-span-4 bg-surface-container-low p-6 rounded-xl border border-outline-variant">
            <h4 className="text-label-sm text-primary mb-2">SCHEMAS</h4>
            <h3 className="text-h3 mb-4">Avro vs Protobuf</h3>
            <p className="text-on-surface-variant text-body-md mb-6">
              A deep dive into serialization formats for high-frequency trading data.
            </p>
            <a href="#" className="text-primary text-label-sm flex items-center gap-1 hover:gap-2 transition-all">
              Read Analysis <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </a>
          </div>

          {/* Snowflake Card */}
          <div className="md:col-span-8 bg-surface-container-highest rounded-xl overflow-hidden relative group min-h-[240px]">
            <div className="absolute inset-0 bg-gradient-to-r from-surface-container-highest to-transparent z-10 p-8 flex flex-col justify-center">
              <h3 className="text-h2 mb-2">Visualizing Snowflake Clusters</h3>
              <p className="text-on-surface-variant max-w-sm mb-4">
                Understanding multi-cluster warehouse scaling through interactive data models.
              </p>
              <button className="bg-white text-on-surface px-6 py-2 rounded-full text-label-sm shadow-sm w-fit hover:bg-primary hover:text-white transition-all">
                Explore Demo
              </button>
            </div>
            <img
              className="absolute right-0 top-0 h-full w-1/2 object-cover opacity-60 group-hover:scale-105 transition-transform duration-500"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAqMp2cZHJAyiHpm90wiyk6UQ9Y4Wh4EGzJu-Vk0i4kPIoYLZwUb-qVsoiPB5I_JW3LGAyacI5bzApTLF28807b0endYumPXunG8sooq5QsOtSgC-_gJRicBI_yMBf0U9HR0HAGjs50w6QbnfQFJ7B6UlobeMeukOXIm4iU-kvmIfJB5eDz0zsfH3xWuQf1iQqoJFb30FV72aJmT81pvJcIqotVVTxWIzFy2rUB7r3wO8el943ardhduaXrRPZMG6NIuPgOcDIDFMU"
              alt="Data visualization"
            />
          </div>
        </div>
      </section>

      {/* Engineering Log */}
      <section className="pt-12 border-t border-outline-variant">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-h2">The Engineering Log</h2>
          <div className="flex gap-2">
            <button className="p-2 border border-outline-variant rounded-lg hover:bg-surface-container transition-colors">
              <span className="material-symbols-outlined">filter_list</span>
            </button>
            <button className="p-2 border border-outline-variant rounded-lg hover:bg-surface-container transition-colors">
              <span className="material-symbols-outlined">search</span>
            </button>
          </div>
        </div>

        <div className="space-y-0">
          <BlogPost
            date="OCT 14, 2024"
            tags={[
              { label: 'ETL', bg: 'bg-tertiary-fixed', text: 'text-on-tertiary-fixed' },
              { label: 'AWS', bg: 'bg-secondary-fixed', text: 'text-on-secondary-fixed' },
            ]}
            title="Building a Serverless Data Lake with AWS Glue and S3"
            description="A breakdown of the cost-efficient architecture used to process 500GB of unstructured logs daily. We cover partitioning strategies and cold-storage optimization techniques that reduced costs by 40%."
            readTime="8 min read"
            comments="12 Comments"
          />
          <BlogPost
            date="SEP 28, 2024"
            tags={[
              { label: 'PYTHON', bg: 'bg-tertiary-fixed', text: 'text-on-tertiary-fixed' },
              { label: 'OPTIMIZATION', bg: 'bg-secondary-fixed', text: 'text-on-secondary-fixed' },
            ]}
            title="Pandas vs. Polars: A Comparative Benchmarking Study"
            description="Why I migrated our preprocessing layer to Polars. Detailed performance charts showing execution time and memory overhead when handling billion-row datasets on commodity hardware."
            readTime="12 min read"
            comments="8 Comments"
          />
          <BlogPost
            date="AUG 12, 2024"
            tags={[
              { label: 'MLOPS', bg: 'bg-tertiary-fixed', text: 'text-on-tertiary-fixed' },
            ]}
            title="Feature Stores: The Missing Link in Production ML"
            description="How we solved training-serving skew by implementing a centralized feature store. Discussion on Feast vs. custom Redis implementations for low-latency feature retrieval."
            readTime="6 min read"
            comments="5 Comments"
          />
        </div>

        {/* Load More */}
        <div className="mt-12 flex justify-center">
          <button className="flex items-center gap-2 px-8 py-3 bg-white border border-outline-variant rounded-full text-label-sm hover:bg-surface-container transition-all">
            Load More Insights
            <span className="material-symbols-outlined">expand_more</span>
          </button>
        </div>
      </section>

      {/* Newsletter */}
      <section className="mt-24 bg-surface-container rounded-3xl p-12 text-center border border-outline-variant">
        <h2 className="text-h2 mb-4">Stay in the Data Loop</h2>
        <p className="text-on-surface-variant max-w-xl mx-auto mb-8 text-body-md">
          Get notified when I drop a new technical deep dive or interactive data experiment. No spam, just pure engineering.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <input
            className="flex-grow px-6 py-3 rounded-full border border-outline-variant focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
            placeholder="email@company.com"
            type="email"
          />
          <button className="bg-primary text-on-primary px-8 py-3 rounded-full text-label-sm font-bold hover:scale-[1.02] transition-transform">
            Subscribe
          </button>
        </div>
      </section>
    </main>
  );
}

/** Reusable blog post component */
function BlogPost({ date, tags, title, description, readTime, comments }) {
  return (
    <article className="group grid md:grid-cols-4 gap-8 items-start py-8 border-b border-surface-container-high last:border-0">
      <div className="md:col-span-1 text-on-surface-variant">
        <time className="text-label-sm block mb-2">{date}</time>
        <div className="flex gap-2">
          {tags.map((tag) => (
            <span
              key={tag.label}
              className={`${tag.bg} ${tag.text} text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded`}
            >
              {tag.label}
            </span>
          ))}
        </div>
      </div>
      <div className="md:col-span-3">
        <h3 className="text-h3 mb-3 group-hover:text-primary transition-colors cursor-pointer">{title}</h3>
        <p className="text-on-surface-variant text-body-md mb-4 leading-relaxed">{description}</p>
        <div className="flex items-center gap-6">
          <span className="flex items-center gap-2 text-label-sm text-on-surface-variant">
            <span className="material-symbols-outlined text-[18px]">schedule</span>
            {readTime}
          </span>
          <span className="flex items-center gap-2 text-label-sm text-on-surface-variant">
            <span className="material-symbols-outlined text-[18px]">chat_bubble_outline</span>
            {comments}
          </span>
        </div>
      </div>
    </article>
  );
}
