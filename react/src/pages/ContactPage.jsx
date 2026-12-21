import { useAuth } from '../context/useAuth';
import PageLayout from '../components/layout/PageLayout';
import ContactForm from '../components/contact/ContactForm';

export default function ContactPage() {
  const { user } = useAuth();

  return (
    <PageLayout title="Contact Us" tagline="Questions about a route? Send a message.">
      <section>
        <h2>Ask about your trip</h2>
        <p>If you have any questions about your trip, send me a message below or email me and I will get back to you within two days.</p>
        <p className="form-help">
          All fields except the trip are required. Your email is filled in from your account, but you can change it.
          You will see a confirmation here once your message is saved.
        </p>
        <ContactForm user={user} />
      </section>
    </PageLayout>
  );
}
