import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <section className="max-w-6xl mx-auto px-4 py-20 md:py-32">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-cyan-600 dark:from-blue-400 dark:to-cyan-400 bg-clip-text text-transparent">
            Software Engineer
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-300 mb-8">
            Building scalable APIs and robust systems. Passionate about Cloud, system design, and solving complex problems.
          </p>
          <div className="flex gap-4">
            <Link 
              to="/about" 
              className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold transition"
            >
              Learn More
            </Link>
            <a 
              href="/cv.pdf" 
              className="border border-blue-500 dark:border-blue-400 text-blue-600 dark:text-blue-400 hover:bg-blue-500 dark:hover:bg-blue-400 hover:text-white dark:hover:text-slate-900 px-8 py-3 rounded-lg font-semibold transition"
            >
              Download CV
            </a>
          </div>
          <div className="mt-8">
            <a href="https://certdirectory.io/profile/minh-ngo?utm_source=github&utm_medium=readme" target="_blank" rel="noopener noreferrer">
              <picture>
                <source media="(prefers-color-scheme: dark)" srcSet="https://certdirectory.io/badge/minh-ngo.svg?style=card&theme=dark" />
                <img alt="Minh NGO on CertDirectory" src="https://certdirectory.io/badge/minh-ngo.svg?style=card" />
              </picture>
            </a>
          </div>
        </div>
        <div className="hidden md:block">
          <div className="bg-gradient-to-br from-blue-500/10 to-cyan-500/10 dark:from-blue-500/20 dark:to-cyan-500/20 p-8 rounded-lg border border-blue-400/20 dark:border-blue-400/30">
            <div className="space-y-4 font-mono text-sm">
              <div><span className="text-purple-600 dark:text-purple-400">public class</span> <span className="text-blue-600 dark:text-blue-300">SoftwareEngineer</span> {'{'}
                <div className="ml-4 space-y-2">
                  <div><span className="text-purple-600 dark:text-purple-400">public static void</span> <span className="text-yellow-600 dark:text-yellow-300">main</span>(String[] args) {'{'}</div>
                  <div className="ml-8 space-y-2">
                    <div>String[] skills = {'{'}</div>
                    <div className="ml-4 space-y-1">
                      <div><span className="text-green-600 dark:text-green-400">"Cloud"</span>,</div>
                      <div><span className="text-green-600 dark:text-green-400">"Kubernetes"</span>,</div>
                      <div><span className="text-green-600 dark:text-green-400">"Kafka"</span>,</div>
                      <div><span className="text-green-600 dark:text-green-400">"AWS"</span>,</div>
                      <div><span className="text-green-600 dark:text-green-400">"DevOps"</span></div>
                      <div><span className="text-green-600 dark:text-green-400">"Platform Engineering"</span></div>
                    </div>
                    <div>{'};'}</div>
                  </div>
                  <div className="ml-4">{'}'}</div>
                </div>
              {'}'}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
