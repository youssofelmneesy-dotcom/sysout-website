import SEO from '../components/SEO';
import { motion } from 'motion/react';
import { Link } from 'react-router';
import { ArrowLeft } from 'lucide-react';

const faqs = [
  {
    question: 'What does SYS OUT actually do?',
    answer:
      'We help businesses solve operational and digital problems through software, websites, data, AI, automation, cybersecurity, and other technology solutions where they make sense.',
  },
  {
    question: 'Do you only build websites?',
    answer:
      'No. Websites are one part of what we do. We also work across backend systems, software, data, AI, automation, cybersecurity, and other digital solutions.',
  },
  {
    question: 'How do you start a project?',
    answer:
      'We start by understanding the business problem, the desired outcome, the current situation, and the constraints. From there, we define the appropriate solution and scope.',
  },
  {
    question: 'Do you work with existing systems?',
    answer:
      'Yes. Depending on the situation, we can improve an existing website or system, connect tools, introduce automation, analyze data, or build new components around an existing setup.',
  },
  {
    question: 'How much does a project cost?',
    answer:
      'There is no single fixed price because scope and requirements vary. After understanding the problem and expected outcome, we can define the scope and provide a suitable proposal.',
  },
  {
    question: 'Do you provide support after delivery?',
    answer:
      'Support and maintenance can be discussed depending on the project, system, and ongoing business requirements.',
  },
];

export default function FAQ() {
  return (
    <>
      <SEO title="Frequently Asked Questions | SYS OUT" description="Answers about SYS OUT services, project process, software, data analytics, AI, automation and working with our team." path="/faq" />
    <main className="min-h-screen bg-[#050608] px-6 py-24 text-white">
      <div className="mx-auto max-w-4xl">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-white/40 transition-colors hover:text-cyan-300"
          style={{ fontFamily: 'Rajdhani, sans-serif' }}
        >
          <ArrowLeft className="h-4 w-4" />
          Back to SYS OUT
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-16"
        >
          <p
            className="mb-4 text-xs uppercase tracking-[0.3em] text-cyan-400/80"
            style={{ fontFamily: 'Rajdhani, sans-serif' }}
          >
            Support
          </p>

          <h1
            className="text-4xl md:text-6xl"
            style={{ fontFamily: 'Orbitron, sans-serif' }}
          >
            Frequently Asked
            <span className="text-cyan-400"> Questions</span>
          </h1>

          <div className="mt-14 space-y-4">
            {faqs.map((faq, index) => (
              <motion.article
                key={faq.question}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="rounded-2xl border border-white/10 bg-white/[0.02] p-7"
              >
                <h2
                  className="text-lg text-white"
                  style={{ fontFamily: 'Orbitron, sans-serif' }}
                >
                  {faq.question}
                </h2>

                <p
                  className="mt-4 leading-7 text-white/40"
                  style={{ fontFamily: 'Rajdhani, sans-serif' }}
                >
                  {faq.answer}
                </p>
              </motion.article>
            ))}
          </div>
        </motion.div>
      </div>
    </main>
    </>
  );
}


