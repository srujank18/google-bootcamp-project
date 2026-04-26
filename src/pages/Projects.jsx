import { useState } from 'react';

const FILTERS = ['All Projects', 'Data Warehousing', 'Real-time Pipelines', 'Cloud Migration'];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All Projects');

  return (
    <main className="max-w-[1120px] mx-auto px-6 pt-32 pb-24">
      {/* Header */}
      <header className="mb-16">
        <h1 className="text-h1 text-on-background mb-4">Engineering Case Studies</h1>
        <p className="text-body-lg text-on-surface-variant max-w-2xl">
          A technical deep-dive into data pipelines, warehouse modeling, and ETL orchestration. Focused on scalable architectures and measurable business impact.
        </p>
      </header>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-3 mb-12">
        {FILTERS.map((filter) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`px-4 py-1.5 rounded-full text-label-sm cursor-pointer transition-colors ${
              activeFilter === filter
                ? 'bg-primary text-white'
                : 'bg-surface-container-high text-on-surface-variant hover:bg-surface-container-highest'
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Case Studies */}
      <div className="space-y-16">
        {/* Project 1: Real-time Telemetry Pipeline */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-2 text-primary text-label-sm">
              <span className="material-symbols-outlined text-base">bolt</span>
              <span>REAL-TIME PIPELINES</span>
            </div>
            <h2 className="text-h2 text-on-background">Multi-Tenant Real-time Telemetry Pipeline</h2>
            <div className="space-y-4">
              <h3 className="text-label-sm text-outline uppercase tracking-widest">Problem Statement</h3>
              <p className="text-body-md text-on-surface-variant leading-relaxed">
                Legacy batch systems were experiencing a 4-hour lag in processing IoT sensor data, leading to delayed response times for critical equipment failure alerts. The system needed to scale to 50k events/second with sub-second latency.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {['Apache Kafka', 'Spark Streaming', 'AWS Kinesis', 'Druid', 'Terraform'].map((t) => (
                <span key={t} className="bg-secondary/10 text-secondary px-3 py-1 rounded-full text-label-sm">{t}</span>
              ))}
            </div>
            <div className="grid grid-cols-3 gap-4 p-6 bg-surface-container-low rounded-xl border border-outline-variant">
              <div>
                <p className="text-primary text-h3">99.8%</p>
                <p className="text-label-sm text-on-surface-variant">SLA Latency</p>
              </div>
              <div className="border-l border-outline-variant pl-4">
                <p className="text-primary text-h3">50K+</p>
                <p className="text-label-sm text-on-surface-variant">Events/Sec</p>
              </div>
              <div className="border-l border-outline-variant pl-4">
                <p className="text-primary text-h3">40%</p>
                <p className="text-label-sm text-on-surface-variant">Cost Reduction</p>
              </div>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="glass-card p-4 rounded-xl aspect-square flex flex-col items-center justify-center relative overflow-hidden">
              <div className="w-full h-full flex items-center justify-center bg-slate-50 rounded-lg border border-dashed border-slate-300">
                <img
                  className="w-full h-full object-cover rounded-lg opacity-90"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAuVwVIb4QFHOQQM1Q5A0ysKVIiPZv9OylBHA805ZophXNgaf9xueI1AcYv_g_9O5F9WPJSUs2BfCMNkG1iX1oziZx0I6X3npN4gwx4xeEZGGHS9co1NNTUkw5SNmD72YnPiS2zEv6drhCbbrYBGVuW17mBuTn77-BlAcqowKWrA0l3S3973gy5OXwUoVMvZGPmSx7i57Dx4qz2NNick1Lzwliz7AklbiG0g1_vvVuxssXdrEo8qKjhTFUseMzUB8bvoe28PZ5Di9c"
                  alt="Data visualization"
                />
              </div>
              <div className="absolute bottom-8 left-8 right-8 bg-white/95 p-4 rounded shadow-lg border border-slate-100">
                <p className="font-code text-code text-on-surface text-center">Architecture: Producer → Kafka → Spark → Druid</p>
              </div>
            </div>
          </div>
        </section>

        <hr className="border-surface-container-high" />

        {/* Project 2: Automated Lakehouse */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="code-container p-6 rounded-xl font-code text-code shadow-xl">
              <div className="flex gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
              </div>
              <pre className="overflow-x-auto text-sm text-gray-300">
{`CREATE TABLE dim_customer (
  cust_sk SERIAL PRIMARY KEY,
  cust_id VARCHAR(50),
  loyalty_tier VARCHAR(20),
  eff_start_date DATE,
  current_flag BOOLEAN
);

-- SCD Type 2 Implementation
MERGE INTO warehouse.fact_sales...`}
              </pre>
            </div>
          </div>
          <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
            <div className="flex items-center gap-2 text-tertiary text-label-sm">
              <span className="material-symbols-outlined text-base">database</span>
              <span>DATA WAREHOUSING</span>
            </div>
            <h2 className="text-h2 text-on-background">Automated Enterprise Lakehouse Migration</h2>
            <div className="space-y-4">
              <h3 className="text-label-sm text-outline uppercase tracking-widest">Problem Statement</h3>
              <p className="text-body-md text-on-surface-variant leading-relaxed">
                A retail client had siloed data across 12 different SQL instances. Reporting was manual and inconsistent. I designed an automated medallion architecture (Bronze/Silver/Gold) to centralize data and implement SCD Type 2 tracking for dimensional history.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {['Snowflake', 'dbt (Data Build Tool)', 'Airflow', 'Python'].map((t) => (
                <span key={t} className="bg-tertiary/10 text-tertiary px-3 py-1 rounded-full text-label-sm">{t}</span>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-6 bg-white rounded-xl border-l-4 border-primary shadow-sm">
                <p className="text-on-background text-h3">300+</p>
                <p className="text-label-sm text-on-surface-variant">Automated Pipelines</p>
              </div>
              <div className="p-6 bg-white rounded-xl border-l-4 border-secondary shadow-sm">
                <p className="text-on-background text-h3">&lt;15m</p>
                <p className="text-label-sm text-on-surface-variant">Data Refresh Rate</p>
              </div>
            </div>
          </div>
        </section>

        <hr className="border-surface-container-high" />

        {/* Project 3: Feature Store */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-2 text-secondary text-label-sm">
              <span className="material-symbols-outlined text-base">psychology</span>
              <span>ML INFRASTRUCTURE</span>
            </div>
            <h2 className="text-h2 text-on-background">Feature Store for Predictive Maintenance</h2>
            <div className="space-y-4">
              <h3 className="text-label-sm text-outline uppercase tracking-widest">Problem Statement</h3>
              <p className="text-body-md text-on-surface-variant leading-relaxed">
                Data scientists were spending 70% of their time on feature engineering for every model. I built a unified Feature Store using Redis and Feast to provide consistent features for both online inference and offline training.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {['Redis', 'Feast', 'Docker', 'Kubernetes'].map((t) => (
                <span key={t} className="bg-secondary/10 text-secondary px-3 py-1 rounded-full text-label-sm">{t}</span>
              ))}
            </div>
            <div className="p-6 rounded-xl bg-surface-container-highest flex items-center gap-6">
              <div className="bg-white p-3 rounded-lg shadow-sm">
                <span className="material-symbols-outlined text-primary text-3xl">speed</span>
              </div>
              <div>
                <p className="text-h3 text-on-background">5x</p>
                <p className="text-label-sm text-on-surface-variant">Faster model deployment cycles across the engineering team</p>
              </div>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
              <div className="p-4 bg-slate-50 border-b border-slate-200">
                <span className="text-xs font-bold text-slate-400">METRIC TRACKING</span>
              </div>
              <div className="p-8 space-y-8">
                <MetricBar label="Training Latency" value={65} valueText="-65%" color="bg-primary" textColor="text-teal-600" />
                <MetricBar label="Feature Reuse" value={80} valueText="+80%" color="bg-secondary" textColor="text-teal-600" />
                <MetricBar label="API Availability" value={99} valueText="99.9%" color="bg-tertiary" textColor="text-teal-600" />
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* CTA Section */}
      <section className="mt-24 p-12 rounded-3xl bg-slate-900 text-white text-center overflow-hidden relative">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, #fff 1px, transparent 0)',
            backgroundSize: '32px 32px'
          }}
        ></div>
        <div className="relative z-10 space-y-6">
          <h2 className="text-h2">Interested in the technical details?</h2>
          <p className="text-body-lg text-slate-400 max-w-xl mx-auto">
            I maintain detailed documentation for all my open-source infrastructure projects on GitHub.
          </p>
          <div className="flex justify-center gap-4 pt-4">
            <button className="bg-teal-500 hover:bg-teal-400 text-slate-900 px-8 py-3 rounded-full text-label-sm transition-all flex items-center gap-2">
              <span className="material-symbols-outlined">code</span>
              Explore GitHub
            </button>
            <button className="bg-slate-800 hover:bg-slate-700 text-white px-8 py-3 rounded-full text-label-sm transition-all border border-slate-700">
              View Documentation
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}

/** Reusable metric bar for the Feature Store card */
function MetricBar({ label, value, valueText, color, textColor }) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between text-label-sm mb-1">
        <span>{label}</span>
        <span className={textColor}>{valueText}</span>
      </div>
      <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
        <div className={`${color} h-full rounded-full transition-all duration-700`} style={{ width: `${value}%` }}></div>
      </div>
    </div>
  );
}
