export default function Home() {
  return (
    <main className="pt-16">
      {/* Hero Section */}
      <section className="max-w-[1120px] mx-auto px-6 py-20 flex flex-col md:flex-row items-center gap-12">
        <div className="flex-1 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary-container/10 text-primary-container rounded-full">
            <span className="material-symbols-outlined text-[18px]">database</span>
            <span className="text-label-sm">Data Engineer Intern</span>
          </div>
          <h1 className="text-h1 text-on-background">
            Architecting Scalable <span className="text-primary">Data Pipelines</span> with Academic Rigor.
          </h1>
          <p className="text-body-lg text-on-surface-variant max-w-2xl">
            I translate complex schemas into high-performance ETL processes, ensuring technical precision and professional reliability in every dataset.
          </p>
          <div className="flex gap-4 pt-4">
            <button className="bg-primary text-on-primary px-8 py-3 rounded-xl text-body-md elevation-l1 hover:translate-y-[-2px] transition-all">
              View My Work
            </button>
            <button className="bg-secondary/10 text-secondary px-8 py-3 rounded-xl text-body-md hover:bg-secondary/20 transition-all">
              Get in Touch
            </button>
          </div>
        </div>
        <div className="flex-1 relative">
          <div className="absolute inset-0 bg-primary/5 rounded-[40px] -rotate-3 scale-105"></div>
          <div className="relative overflow-hidden rounded-[32px] aspect-square elevation-l2 border-4 border-white">
            <img
              alt="Srujan's professional profile portrait"
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida/ADBb0ugaUCM-ZRnYQ3Plo0bLa-azNfRJ6WFzNKTL-TSv7vU6LN1InypCpTojf-2392D3T_ctlH4HnfDr0qSt6fCnIGb-_FJMeh2sPcRCaZHXxHI7zmc6ZupPajkIdbH7kyy17Dfv_ZIo8egMwgrBLiP_yqvFqgXIenjXnYzjdabUfKHlQMAWYgVFyTa5zMuI0SUoEuDWcNwPcMMS1qzPuUMmdkwRcO1KAzwC35PcQ5hyMB_vTBp_yxD4eAE7jDERuQ8tIcx_8imtFTg9"
            />
          </div>
        </div>
      </section>

      {/* About Section (Bento Grid) */}
      <section className="bg-surface-container-lowest py-20">
        <div className="max-w-[1120px] mx-auto px-6">
          <div className="mb-12">
            <h2 className="text-h2 text-on-background">The Core Architecture</h2>
            <div className="h-1 w-20 bg-primary mt-4"></div>
          </div>
          <div className="grid grid-cols-12 gap-6">
            {/* About Text */}
            <div className="col-span-12 md:col-span-7 bg-white p-8 rounded-3xl elevation-l1 border border-slate-100 flex flex-col justify-center">
              <h3 className="text-h3 mb-4 text-on-background">System Overview</h3>
              <p className="text-body-md text-on-surface-variant leading-relaxed">
                Hello, I'm Srujan. I specialize in building the hidden infrastructure that powers data-driven decisions.
                My approach combines the curiosity of academic research with the structured thinking required for
                enterprise-grade data engineering. Currently focusing on Spark optimizations and real-time streaming architectures.
              </p>
            </div>
            {/* Education */}
            <div className="col-span-12 md:col-span-5 bg-tertiary-container/5 p-8 rounded-3xl border border-tertiary-container/10">
              <span className="material-symbols-outlined text-tertiary-container mb-4 text-4xl">school</span>
              <h3 className="text-h3 mb-2 text-on-background">Education</h3>
              <p className="text-label-sm text-tertiary-container font-bold mb-1">MS in Data Science</p>
              <p className="text-body-md text-on-surface-variant">GPA 3.9/4.0 • Expected 2025</p>
            </div>
            {/* Stats */}
            <div className="col-span-12 md:col-span-4 bg-primary/5 p-8 rounded-3xl flex flex-col items-center justify-center text-center">
              <div className="text-4xl font-bold text-primary mb-2">500+</div>
              <p className="text-label-sm text-on-surface-variant uppercase tracking-widest">Pipelines Deployed</p>
            </div>
            <div className="col-span-12 md:col-span-4 bg-secondary/5 p-8 rounded-3xl flex flex-col items-center justify-center text-center">
              <div className="text-4xl font-bold text-secondary mb-2">TB</div>
              <p className="text-label-sm text-on-surface-variant uppercase tracking-widest">Data Managed Weekly</p>
            </div>
            <div className="col-span-12 md:col-span-4 bg-tertiary/5 p-8 rounded-3xl flex flex-col items-center justify-center text-center">
              <div className="text-4xl font-bold text-tertiary mb-2">99.9%</div>
              <p className="text-label-sm text-on-surface-variant uppercase tracking-widest">Uptime Precision</p>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-20 max-w-[1120px] mx-auto px-6">
        <div className="flex flex-col md:flex-row gap-16">
          <div className="md:w-1/3">
            <h2 className="text-h2 mb-6">Technical Stack</h2>
            <p className="text-body-md text-on-surface-variant mb-8">
              My toolkit is curated for high-velocity data environments where reliability is the baseline, not an afterthought.
            </p>
            <div className="flex flex-wrap gap-2">
              {['Apache Spark', 'Python', 'SQL', 'Kubernetes', 'AWS/GCP'].map((skill) => (
                <span key={skill} className="px-4 py-1.5 bg-secondary/10 text-secondary rounded-full text-label-sm">
                  {skill}
                </span>
              ))}
            </div>
          </div>
          <div className="md:w-2/3 space-y-8">
            <SkillBar label="ETL Pipeline Orchestration" value={95} />
            <SkillBar label="Distributed Computing (Spark/Hadoop)" value={88} />
            <SkillBar label="Data Warehousing (Snowflake/BigQuery)" value={92} />
            <SkillBar label="Cloud Infrastructure" value={80} />
          </div>
        </div>
      </section>

      {/* Experience Timeline */}
      <section className="bg-surface py-20">
        <div className="max-w-[1120px] mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-h2">Career Log</h2>
            <p className="text-body-md text-on-surface-variant mt-2">Iterative growth through professional challenges.</p>
          </div>
          <div className="relative border-l-2 border-slate-200 ml-4 md:ml-0 md:left-1/2">
            {/* Experience Item 1 */}
            <div className="mb-12 relative">
              <div className="absolute -left-2.5 top-0 w-5 h-5 bg-primary rounded-full border-4 border-white shadow-sm"></div>
              <div className="ml-10 md:ml-[-540px] md:w-[500px] bg-white p-8 rounded-2xl elevation-l1 border border-slate-100">
                <span className="text-label-sm text-primary block mb-2">2023 - PRESENT</span>
                <h3 className="text-h3 mb-1">Data Engineer Intern</h3>
                <p className="text-secondary font-semibold mb-4 text-sm">Enterprise Tech Solutions</p>
                <p className="text-on-surface-variant text-sm">
                  Optimizing large-scale data ingestion for cloud-native analytics platforms. Reduced ETL latency by 40% using optimized Spark partitions.
                </p>
              </div>
            </div>
            {/* Experience Item 2 */}
            <div className="mb-12 relative">
              <div className="absolute -left-2.5 top-0 w-5 h-5 bg-primary rounded-full border-4 border-white shadow-sm"></div>
              <div className="ml-10 md:ml-10 md:w-[500px] bg-white p-8 rounded-2xl elevation-l1 border border-slate-100">
                <span className="text-label-sm text-primary block mb-2">2022 - 2023</span>
                <h3 className="text-h3 mb-1">Research Assistant</h3>
                <p className="text-secondary font-semibold mb-4 text-sm">University Lab for Data Systems</p>
                <p className="text-on-surface-variant text-sm">
                  Engineered data collection scripts for multi-node sensor networks. Published findings on efficient data streaming in low-bandwidth environments.
                </p>
              </div>
            </div>
            {/* Experience Item 3 */}
            <div className="relative">
              <div className="absolute -left-2.5 top-0 w-5 h-5 bg-primary rounded-full border-4 border-white shadow-sm"></div>
              <div className="ml-10 md:ml-[-540px] md:w-[500px] bg-white p-8 rounded-2xl elevation-l1 border border-slate-100">
                <span className="text-label-sm text-primary block mb-2">SUMMER 2022</span>
                <h3 className="text-h3 mb-1">Junior Analyst</h3>
                <p className="text-secondary font-semibold mb-4 text-sm">DataFlow Dynamics</p>
                <p className="text-on-surface-variant text-sm">
                  Automated reporting workflows using Python and SQL, saving the team 15 manual hours per week.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

/** Reusable skill bar component */
function SkillBar({ label, value }) {
  return (
    <div>
      <div className="flex justify-between mb-2">
        <span className="text-label-sm text-on-background">{label}</span>
        <span className="text-label-sm text-primary">{value}%</span>
      </div>
      <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
        <div className="h-full bg-primary rounded-full transition-all duration-700" style={{ width: `${value}%` }}></div>
      </div>
    </div>
  );
}
