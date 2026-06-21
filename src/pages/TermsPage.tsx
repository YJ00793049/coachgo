import React from 'react';
import PageTransition from '../components/PageTransition';
import { FileText, CheckCircle, User, CreditCard, AlertTriangle, Scale, Mail, Sparkles, Copyright, Gavel } from 'lucide-react';

const sectionHeadingStyle = { color: 'var(--ink)' };
const bodyStyle = { color: 'rgba(27,24,19,0.7)' };
const iconStyle = { color: 'rgba(27,24,19,0.4)' };
const cardStyle = { background: 'rgba(27,24,19,0.03)', border: '1px solid rgba(27,24,19,0.08)' };

export default function TermsPage() {
  const lastUpdated = "March 18, 2026";

  return (
    <PageTransition>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center mb-16">
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6"
            style={{ background: 'rgba(27,24,19,0.05)', color: 'var(--ink)' }}>
            <FileText size={32} />
          </div>
          <h1 className="text-5xl font-bold tracking-tight mb-4" style={{ color: 'var(--ink)' }}>Terms of Service</h1>
          <p className="text-lg" style={{ color: 'rgba(27,24,19,0.5)' }}>Last updated: {lastUpdated}</p>
        </div>

        <div className="p-8 md:p-12 rounded-3xl space-y-12" style={cardStyle}>

          <section>
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3" style={sectionHeadingStyle}>
              <CheckCircle size={24} style={iconStyle} />
              1. Acceptance of Terms
            </h2>
            <div className="space-y-4 leading-relaxed" style={bodyStyle}>
              <p>
                By accessing or using the CoachGo platform, you agree to be bound by these Terms of Service. If you do not agree to all the terms and conditions, then you may not access the platform or use any services.
              </p>
              <p>
                CoachGo reserves the right to update, change or replace any part of these Terms of Service by posting updates and/or changes to our website. It is your responsibility to check this page periodically for changes.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3" style={sectionHeadingStyle}>
              <User size={24} style={iconStyle} />
              2. Use of Platform
            </h2>
            <div className="space-y-4 leading-relaxed" style={bodyStyle}>
              <p>
                You must be at least 13 years of age to use this platform. If you are under 18, you must have the consent of a parent or legal guardian.
              </p>
              <p>
                You are responsible for maintaining the confidentiality of your account and password and for restricting access to your computer or mobile device. You agree to accept responsibility for all activities that occur under your account.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3" style={sectionHeadingStyle}>
              <Scale size={24} style={iconStyle} />
              3. Coach and Player Responsibilities
            </h2>
            <div className="space-y-4 leading-relaxed" style={bodyStyle}>
              <p><strong style={{ color: 'rgba(27,24,19,0.9)' }}>Players:</strong> You agree to provide accurate information about yourself, share contact details responsibly when connecting, and communicate respectfully with coaches.</p>
              <p><strong style={{ color: 'rgba(27,24,19,0.9)' }}>Coaches:</strong> You agree to provide professional instruction, maintain a safe environment, and accurately represent your qualifications and experience.</p>
              <p>
                CoachGo is a discovery and connection platform between players and coaches. We do not employ the coaches and are not responsible for their individual conduct or the quality of instruction provided.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3" style={sectionHeadingStyle}>
              <CreditCard size={24} style={iconStyle} />
              4. Scheduling and Payments
            </h2>
            <div className="space-y-4 leading-relaxed" style={bodyStyle}>
              <p>
                CoachGo does not process payments or schedule sessions. Once a player connects with a coach, all scheduling, pricing, and payment are arranged directly between the player and the coach.
              </p>
              <p>
                Any agreements about pricing, refunds, or cancellations are between the player and the coach. If you have a concern about a coach, please contact our support team and we'll do our best to help.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3" style={sectionHeadingStyle}>
              <AlertTriangle size={24} style={iconStyle} />
              5. Connections and Conduct
            </h2>
            <div className="space-y-4 leading-relaxed" style={bodyStyle}>
              <p>
                When you send a connection request, you choose what contact information to share with a coach. The coach may use it to reach out to you about training.
              </p>
              <p>
                Misuse of contact information, spam, or harassment is prohibited and may result in removal from the platform.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3" style={sectionHeadingStyle}>
              <Scale size={24} style={iconStyle} />
              6. Liability and Governing Law
            </h2>
            <div className="space-y-4 leading-relaxed" style={bodyStyle}>
              <p>
                CoachGo and its affiliates shall not be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses.
              </p>
              <p>
                These Terms shall be governed and construed in accordance with the laws of California, United States, without regard to its conflict of law provisions.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3" style={sectionHeadingStyle}>
              <Sparkles size={24} style={iconStyle} />
              7. Artificial Intelligence
            </h2>
            <div className="space-y-4 leading-relaxed" style={bodyStyle}>
              <p>
                CoachGo uses AI (powered by Groq) to power its support chat assistant. The assistant can help you navigate the platform, learn how connecting works, and find coaches that may fit your needs.
              </p>
              <p>
                AI-generated responses are provided for general informational and support purposes only. They are <strong style={{ color: 'rgba(27,24,19,0.9)' }}>not professional coaching, medical, training, or financial advice</strong>, and should not be relied upon as a substitute for guidance from a qualified coach or professional. AI responses may be inaccurate or incomplete, and you use them at your own discretion.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3" style={sectionHeadingStyle}>
              <Copyright size={24} style={iconStyle} />
              8. Copyright & DMCA Policy
            </h2>
            <div className="space-y-4 leading-relaxed" style={bodyStyle}>
              <p>
                CoachGo respects the intellectual property rights of others and expects its users to do the same. We respond to notices of alleged copyright infringement that comply with the Digital Millennium Copyright Act ("DMCA").
              </p>
              <p>
                If you believe that content on CoachGo infringes your copyright, please send a written notice to our designated agent at{' '}
                <strong style={{ color: 'var(--ink)' }}>yuvrajjindal2020@gmail.com</strong> that includes all of the following:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>A description of the copyrighted work you claim has been infringed.</li>
                <li>A description of where the allegedly infringing material is located on the platform (e.g., a URL or coach profile) so we can find it.</li>
                <li>Your contact information, including your full name, address, telephone number, and email address.</li>
                <li>A statement that you have a good-faith belief that the disputed use is not authorized by the copyright owner, its agent, or the law.</li>
                <li>A statement, made under penalty of perjury, that the information in your notice is accurate and that you are the copyright owner or are authorized to act on the owner's behalf.</li>
                <li>Your physical or electronic signature.</li>
              </ul>
              <p>
                Upon receiving a valid notice, CoachGo will remove or disable access to the infringing content within a reasonable time.
              </p>
              <p>
                <strong style={{ color: 'rgba(27,24,19,0.9)' }}>Counter-notification:</strong> If you believe your content was removed in error, you may send a counter-notification to the same address. It must include your contact information, a description of the removed material and its prior location, a statement under penalty of perjury that you have a good-faith belief the material was removed by mistake or misidentification, your consent to the jurisdiction of the federal court in your district, and your signature. We may restore the content if the original complainant does not pursue a court order within the time permitted by law.
              </p>
              <p>
                <strong style={{ color: 'rgba(27,24,19,0.9)' }}>Repeat infringers:</strong> CoachGo will, in appropriate circumstances, suspend or terminate the accounts of users who are determined to be repeat infringers.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3" style={sectionHeadingStyle}>
              <Gavel size={24} style={iconStyle} />
              9. Dispute Resolution & Binding Arbitration
            </h2>
            <div className="space-y-4 leading-relaxed" style={bodyStyle}>
              <p>
                <strong style={{ color: 'rgba(27,24,19,0.9)' }}>Please read this section carefully — it affects your legal rights.</strong> By using CoachGo, you and CoachGo agree that any dispute, claim, or controversy arising out of or relating to these Terms or the platform will be resolved through <strong style={{ color: 'rgba(27,24,19,0.9)' }}>binding individual arbitration</strong>, rather than in court, except as set out below.
              </p>
              <p>
                <strong style={{ color: 'rgba(27,24,19,0.9)' }}>Informal resolution first.</strong> Before starting arbitration, you agree to first contact us at yuvrajjindal2020@gmail.com and give us at least <strong style={{ color: 'rgba(27,24,19,0.9)' }}>30 days</strong> to resolve the dispute informally. Most concerns can be resolved this way.
              </p>
              <p>
                <strong style={{ color: 'rgba(27,24,19,0.9)' }}>Arbitration.</strong> If we cannot resolve the dispute, it will be settled by binding arbitration administered by the <strong style={{ color: 'rgba(27,24,19,0.9)' }}>American Arbitration Association (AAA)</strong> under its applicable rules. The arbitrator's decision will be final and may be entered as a judgment in any court of competent jurisdiction.
              </p>
              <p>
                <strong style={{ color: 'rgba(27,24,19,0.9)' }}>Waiver of jury trial and class actions.</strong> You and CoachGo waive the right to a trial by jury and agree that claims may be brought only in an individual capacity — <strong style={{ color: 'rgba(27,24,19,0.9)' }}>not as a plaintiff or class member in any class, consolidated, or representative action</strong>.
              </p>
              <p>
                <strong style={{ color: 'rgba(27,24,19,0.9)' }}>Small claims exception.</strong> Either party may instead bring an individual claim in small claims court if it qualifies.
              </p>
              <p>
                <strong style={{ color: 'rgba(27,24,19,0.9)' }}>Governing law.</strong> These Terms and any dispute between you and CoachGo are governed by the laws of the <strong style={{ color: 'rgba(27,24,19,0.9)' }}>State of California</strong>, without regard to its conflict-of-law principles.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3" style={sectionHeadingStyle}>
              <Mail size={24} style={iconStyle} />
              10. Contact Us
            </h2>
            <div className="space-y-4 leading-relaxed" style={bodyStyle}>
              <p>
                If you have any questions about these Terms of Service, please contact us at:
              </p>
              <p className="font-bold" style={{ color: 'var(--ink)' }}>
                support@coachgonline.com
              </p>
            </div>
          </section>

        </div>
      </div>
    </PageTransition>
  );
}
