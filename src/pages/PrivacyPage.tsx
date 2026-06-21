import React from 'react';
import PageTransition from '../components/PageTransition';
import { Shield, Lock, Eye, Globe, UserCheck, Mail, Sparkles, Database, Clock } from 'lucide-react';

const sectionHeadingStyle = { color: 'var(--ink)' };
const bodyStyle = { color: 'rgba(27,24,19,0.7)' };
const iconStyle = { color: 'rgba(27,24,19,0.4)' };
const cardStyle = { background: 'rgba(27,24,19,0.03)', border: '1px solid rgba(27,24,19,0.08)' };
const strong = { color: 'rgba(27,24,19,0.9)' };

const PRIVACY_EMAIL = 'yuvrajjindal2020@gmail.com';

export default function PrivacyPage() {
  const lastUpdated = "March 18, 2026";

  return (
    <PageTransition>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center mb-16">
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6"
            style={{ background: 'rgba(27,24,19,0.05)', color: 'var(--ink)' }}>
            <Shield size={32} />
          </div>
          <h1 className="text-5xl font-bold tracking-tight mb-4" style={{ color: 'var(--ink)' }}>Privacy Policy</h1>
          <p className="text-lg" style={{ color: 'rgba(27,24,19,0.5)' }}>Last updated: {lastUpdated}</p>
        </div>

        <div className="p-8 md:p-12 rounded-3xl space-y-12" style={cardStyle}>

          <section>
            <p className="leading-relaxed" style={bodyStyle}>
              CoachGo is built to connect baseball players with specialized coaches. We collect only the
              minimal data needed to run that service, we never sell your personal information to anyone, and we
              never store payment credentials. This policy explains exactly what we collect, how we use it, how
              long we keep it, and the rights you have over your data.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3" style={sectionHeadingStyle}>
              <Eye size={24} style={iconStyle} />
              1. Information We Collect
            </h2>
            <div className="space-y-4 leading-relaxed" style={bodyStyle}>
              <p>
                We collect information that you provide directly to us when you create an account, connect with a coach, or communicate with us. This includes:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong style={strong}>Personal Information:</strong> Name, email address, phone number, and profile picture.</li>
                <li><strong style={strong}>Player Information:</strong> Age, grade, skill level, position, and goals for personalized coaching.</li>
                <li><strong style={strong}>Connection Information:</strong> The contact details you choose to share with a coach when you send a connection request.</li>
                <li><strong style={strong}>Communications:</strong> Any messages you send to coaches or our support team.</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3" style={sectionHeadingStyle}>
              <Database size={24} style={iconStyle} />
              2. Data We Collect and How We Use It
            </h2>
            <div className="space-y-4 leading-relaxed" style={bodyStyle}>
              <p>Here is a detailed breakdown of the categories of data we handle:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong style={strong}>Personal Information (players):</strong> name, age or grade, email,
                  phone number, position, skill level, goals, and bio. Used to set up your account and help
                  coaches understand how to train you.
                </li>
                <li>
                  <strong style={strong}>Coach Information:</strong> name, email, phone, specialties, bio, and
                  years of experience. Used to build public coach profiles so players can discover and connect
                  with them.
                </li>
                <li>
                  <strong style={strong}>Usage Data:</strong> pages visited, features used, and search queries.
                  This is collected through Google Analytics and used to understand how the platform is used and
                  to improve it.
                </li>
                <li>
                  <strong style={strong}>Payment Information:</strong> <strong style={strong}>not stored.</strong>{' '}
                  CoachGo does not process payments. Any payment between a player and coach happens directly
                  through an external service such as Venmo, and we never see or store payment credentials.
                </li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3" style={sectionHeadingStyle}>
              <Globe size={24} style={iconStyle} />
              3. How We Use Your Information
            </h2>
            <div className="space-y-4 leading-relaxed" style={bodyStyle}>
              <p>We use the information we collect to:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Provide, maintain, and improve our services.</li>
                <li>Facilitate connections and communication between players and coaches.</li>
                <li>Send you technical notices, updates, and support messages.</li>
                <li>Personalize your experience on our platform.</li>
                <li>Protect against fraudulent or illegal activity.</li>
              </ul>
              <p>We do not sell your personal information.</p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3" style={sectionHeadingStyle}>
              <Lock size={24} style={iconStyle} />
              4. Cookies and Tracking
            </h2>
            <div className="space-y-4 leading-relaxed" style={bodyStyle}>
              <p>
                We use cookies and similar tracking technologies to track the activity on our service and hold certain information. Cookies are files with small amount of data which may include an anonymous unique identifier.
              </p>
              <p>
                You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent. However, if you do not accept cookies, you may not be able to use some portions of our service.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3" style={sectionHeadingStyle}>
              <UserCheck size={24} style={iconStyle} />
              5. Third-Party Services
            </h2>
            <div className="space-y-4 leading-relaxed" style={bodyStyle}>
              <p>
                We may employ third-party companies and individuals to facilitate our service, provide the service on our behalf, or perform service-related services. These third parties have access to your Personal Information only to perform these tasks on our behalf and are obligated not to disclose or use it for any other purpose.
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong style={strong}>Firebase:</strong> For authentication and database management.</li>
                <li><strong style={strong}>Resend:</strong> To send connection and account emails on our behalf.</li>
                <li><strong style={strong}>Google Analytics:</strong> To analyze how our service is used, including pages visited and search queries.</li>
                <li><strong style={strong}>Groq:</strong> To power our AI support chat assistant (see the Artificial Intelligence section below).</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3" style={sectionHeadingStyle}>
              <Clock size={24} style={iconStyle} />
              6. Data Retention
            </h2>
            <div className="space-y-4 leading-relaxed" style={bodyStyle}>
              <p>We keep your data only as long as we need it:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong style={strong}>Player and coach accounts:</strong> retained until you request deletion.</li>
                <li><strong style={strong}>Messages:</strong> deleted after 90 days of inactivity in a conversation.</li>
                <li><strong style={strong}>Error logs:</strong> deleted after 30 days.</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3" style={sectionHeadingStyle}>
              <Shield size={24} style={iconStyle} />
              7. Your Rights
            </h2>
            <div className="space-y-4 leading-relaxed" style={bodyStyle}>
              <p>
                Depending on your location, you may have certain rights regarding your personal information, including:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>The right to access or export the personal information we hold about you.</li>
                <li>The right to request that we correct any inaccurate information.</li>
                <li>The right to request that we delete your personal information.</li>
                <li>The right to object to our processing of your information.</li>
              </ul>
              <p>
                To request a data export, deletion, or correction, email us at{' '}
                <strong style={{ color: 'var(--ink)' }}>{PRIVACY_EMAIL}</strong> and we'll handle your request.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3" style={sectionHeadingStyle}>
              <Sparkles size={24} style={iconStyle} />
              8. Artificial Intelligence
            </h2>
            <div className="space-y-4 leading-relaxed" style={bodyStyle}>
              <p>
                CoachGo uses AI to power its support chat assistant. The assistant is built on Groq, which processes the messages you send in the chat to generate helpful responses.
              </p>
              <p>
                We do not store your chat conversations permanently — messages are used only to generate a response during your session. Please do not share sensitive personal information (such as passwords, financial details, or health information) in the support chat.
              </p>
              <p>
                AI-generated responses are provided for general support and informational purposes only and may not always be accurate.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3" style={sectionHeadingStyle}>
              <Mail size={24} style={iconStyle} />
              9. Contact Us
            </h2>
            <div className="space-y-4 leading-relaxed" style={bodyStyle}>
              <p>
                If you have any questions about this Privacy Policy, please contact us at:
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
