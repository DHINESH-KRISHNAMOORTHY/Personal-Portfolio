import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import ConversationForm from "@/components/ConversationForm";
import WaveBackground from "@/components/WaveBackground";

export const metadata: Metadata = {
  title: "Start a Conversation",
  description: "Share a project or collaboration enquiry with Jayadev Labs.",
};

export default function ConversationPage() {
  return (
    <div className="relative min-h-screen">
      <WaveBackground />
      <div className="hairlines" aria-hidden="true" />
      <Navbar active="conversation" />
      <main id="main" className="relative z-10 min-h-screen pt-[136px]">
        <ConversationForm />
      </main>
      <div className="relative z-10">
        <Footer isConversationPage />
      </div>
    </div>
  );
}
