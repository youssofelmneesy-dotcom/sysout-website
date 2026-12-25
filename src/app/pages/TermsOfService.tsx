import SEO from '../components/SEO';  
import { Link } from 'react-router';
import { ArrowLeft } from 'lucide-react';

export default function TermsOfService() {
  return (
    <>
      <SEO title="Terms of Service | SYS OUT" description="Review the terms that apply to SYS OUT website use and project engagements." path="/terms-of-service" />
    <main className="min-h-screen bg-[#050608] px-6 py-24 text-white">
      <div className="mx-auto max-w-4xl">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-white/40 hover:text-cyan-300"
          style={{ fontFamily: 'Rajdhani, sans-serif' }}
        >
          <ArrowLeft className="h-4 w-4" />
          Back to SYS OUT
        </Link>

        <article className="mt-16">
          <p
            className="mb-4 text-xs uppercase tracking-[0.3em] text-cyan-400/80"
            style={{ fontFamily: 'Rajdhani, sans-serif' }}
          >
            Legal
          </p>

          <h1
            className="text-4xl md:text-6xl"
            style={{ fontFamily: 'Orbitron, sans-serif' }}
          >
            Terms of <span className="text-cyan-400">Service</span>
          </h1>

          <div
            className="mt-12 space-y-10 leading-8 text-white/45"
            style={{ fontFamily: 'Rajdhani, sans-serif' }}
          >
            <section>
              <h2 className="text-xl text-white">1. Services</h2>
              <p className="mt-3">
                SYS OUT provides technology and digital services according to
                the scope agreed with each client. Services may include
                software development, websites, data, AI, automation,
                cybersecurity, design, and related digital solutions.
              </p>
            </section>

            <section>
              <h2 className="text-xl text-white">2. Project scope</h2>
              <p className="mt-3">
                Project scope, deliverables, timelines, pricing, payment
                terms, responsibilities, and other commercial conditions are
                agreed separately for each project.
              </p>
            </section>

            <section>
              <h2 className="text-xl text-white">3. Client responsibilities</h2>
              <p className="mt-3">
                Clients are responsible for providing accurate information,
                required access, approvals, content, and other materials
                reasonably necessary for the agreed work.
              </p>
            </section>

            <section>
              <h2 className="text-xl text-white">4. Intellectual property</h2>
              <p className="mt-3">
                Ownership and licensing of project deliverables are determined
                by the applicable project agreement. Third-party libraries,
                services, assets, and technologies remain subject to their
                respective licenses and terms.
              </p>
            </section>

            <section>
              <h2 className="text-xl text-white">5. Contact</h2>
              <p className="mt-3">
                Questions regarding these terms can be sent to{' '}
                <a
                  href="mailto:sysout.eg@gmail.com"
                  className="text-cyan-300 hover:text-cyan-200"
                >
                  sysout.eg@gmail.com
                </a>
                .
              </p>
            </section>
          </div>
        </article>
      </div>
    </main>
    </>
  );
}


