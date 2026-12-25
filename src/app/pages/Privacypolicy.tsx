import SEO from '../components/SEO';
import { Link } from 'react-router';
import { ArrowLeft } from 'lucide-react';

export default function PrivacyPolicy() {
  return (
    <>
      <SEO title="Privacy Policy | SYS OUT" description="Read how SYS OUT handles information shared through our website and business communications." path="/privacy-policy" />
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
            Privacy <span className="text-cyan-400">Policy</span>
          </h1>

          <div
            className="mt-12 space-y-10 leading-8 text-white/45"
            style={{ fontFamily: 'Rajdhani, sans-serif' }}
          >
            <section>
              <h2 className="text-xl text-white">Information we collect</h2>
              <p className="mt-3">
                When you contact SYS OUT, we may receive information that you
                choose to provide, such as your name, email address, phone
                number, company information, and details about your project.
              </p>
            </section>

            <section>
              <h2 className="text-xl text-white">How we use information</h2>
              <p className="mt-3">
                We use submitted information to communicate with you, understand
                project requirements, provide requested services, and improve
                our website and service experience.
              </p>
            </section>

            <section>
              <h2 className="text-xl text-white">Data sharing</h2>
              <p className="mt-3">
                SYS OUT does not sell personal information. Information may be
                shared with service providers only where necessary to operate
                relevant services or fulfill legitimate business requirements.
              </p>
            </section>

            <section>
              <h2 className="text-xl text-white">Security</h2>
              <p className="mt-3">
                We take reasonable measures to protect information handled
                through our website and business communications. No internet
                transmission can be guaranteed to be completely secure.
              </p>
            </section>

            <section>
              <h2 className="text-xl text-white">Contact</h2>
              <p className="mt-3">
                For privacy-related questions, contact us at{' '}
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

