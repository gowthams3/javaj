import { useState } from "react";
import Layout from "@/components/Layout";
import ScrollAnimator from "@/components/ScrollAnimator";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MessageCircle, Mail, Phone, MapPin, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Distributor = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", phone: "", location: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message Sent!",
      description: "Thank you for your interest. We'll get back to you soon.",
    });
    setForm({ name: "", phone: "", location: "", message: "" });
  };

  const whatsappLink = `https://wa.me/15550000000?text=${encodeURIComponent("Hi, I'm interested in becoming a Javaj distributor.")}`;
  const emailLink = `mailto:distributors@javaj.com?subject=${encodeURIComponent("Distributor Inquiry")}&body=${encodeURIComponent("Hi, I would like to learn more about becoming a Javaj distributor.")}`;

  return (
    <Layout>
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4 lg:px-8">
          <ScrollAnimator>
            <div className="text-center mb-16">
              <h1 className="text-4xl lg:text-6xl font-heading font-bold text-foreground">
                Become a <span className="text-gradient-red">Distributor</span>
              </h1>
              <p className="text-muted-foreground mt-4 max-w-2xl mx-auto text-lg">
                Partner with Javaj and bring premium beverages to your market. Join our growing global network.
              </p>
            </div>
          </ScrollAnimator>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 max-w-5xl mx-auto">
            {/* Quick Contact */}
            <ScrollAnimator animation="fadeLeft">
              <div className="space-y-6">
                <h2 className="text-2xl font-heading font-bold text-foreground">Get in Touch</h2>
                <p className="text-muted-foreground">
                  Reach out to us directly via WhatsApp or email for the fastest response.
                </p>

                <div className="space-y-4">
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 glass rounded-xl p-5 hover-lift group cursor-pointer border border-border hover:border-primary/40 transition-all"
                  >
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <MessageCircle size={24} className="text-primary" />
                    </div>
                    <div>
                      <div className="font-heading font-semibold text-foreground">WhatsApp</div>
                      <div className="text-sm text-muted-foreground">Chat with us instantly</div>
                    </div>
                  </a>

                  <a
                    href={emailLink}
                    className="flex items-center gap-4 glass rounded-xl p-5 hover-lift group cursor-pointer border border-border hover:border-primary/40 transition-all"
                  >
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <Mail size={24} className="text-primary" />
                    </div>
                    <div>
                      <div className="font-heading font-semibold text-foreground">Email</div>
                      <div className="text-sm text-muted-foreground">distributors@javaj.com</div>
                    </div>
                  </a>
                </div>

                <div className="glass rounded-xl p-6 border border-border mt-8">
                  <h3 className="font-heading font-semibold text-foreground mb-4">Why Partner with Javaj?</h3>
                  <ul className="space-y-3 text-sm text-muted-foreground">
                    {[
                      "Premium product portfolio with strong brand recognition",
                      "Competitive margins and flexible terms",
                      "Marketing support and brand materials",
                      "Dedicated partner management team",
                      "Growing global demand and market opportunity",
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-primary mt-0.5">✦</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </ScrollAnimator>

            {/* Form */}
            <ScrollAnimator animation="fadeRight">
              <form onSubmit={handleSubmit} className="glass rounded-2xl p-6 lg:p-8 border border-border space-y-5">
                <h2 className="text-2xl font-heading font-bold text-foreground">Send us a Message</h2>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground flex items-center gap-2">
                    <Phone size={14} className="text-primary" /> Name
                  </label>
                  <Input
                    placeholder="Your full name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                    maxLength={100}
                    className="bg-secondary/50 border-border"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground flex items-center gap-2">
                    <Phone size={14} className="text-primary" /> Phone
                  </label>
                  <Input
                    placeholder="Your phone number"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    required
                    maxLength={20}
                    className="bg-secondary/50 border-border"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground flex items-center gap-2">
                    <MapPin size={14} className="text-primary" /> Location
                  </label>
                  <Input
                    placeholder="City, Country"
                    value={form.location}
                    onChange={(e) => setForm({ ...form, location: e.target.value })}
                    required
                    maxLength={100}
                    className="bg-secondary/50 border-border"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground flex items-center gap-2">
                    <Send size={14} className="text-primary" /> Message
                  </label>
                  <Textarea
                    placeholder="Tell us about your business and distribution plans..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    required
                    maxLength={1000}
                    rows={4}
                    className="bg-secondary/50 border-border resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-heading font-semibold rounded-full glow-red transition-all hover:scale-[1.02]"
                >
                  Submit Inquiry
                </Button>
              </form>
            </ScrollAnimator>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Distributor;
