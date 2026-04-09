import Layout from "@/components/Layout";
import ScrollAnimator from "@/components/ScrollAnimator";
import { Zap, Heart, Globe, Leaf } from "lucide-react";

const values = [
  { title: "Quality", desc: "Delivering excellence in every product we create." },
  { title: "Customer Centricity", desc: "Putting customers at the heart of every decision." },
  { title: "Sustainability", desc: "Building responsibly for a better future." },
  { title: "Reliability", desc: "Consistency you can trust every single time." },
  { title: "Transparency", desc: "Honest practices and open communication." },
  { title: "Availability", desc: "Ensuring our products are always within reach." },
];

const About = () => {
  return (
    <Layout>

      {/* 🔥 PREMIUM HERO SECTION */}
      <section className="relative py-28 lg:py-40 overflow-hidden">

        {/* 🌈 Gradient Mesh Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 via-orange-500/5 to-transparent"></div>

        {/* 🔴 Glow Orbs */}
        <div className="absolute top-[-100px] left-[-100px] w-[300px] h-[300px] bg-red-500/20 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-120px] right-[-80px] w-[300px] h-[300px] bg-orange-500/20 rounded-full blur-[120px]"></div>

        {/* ✨ Floating Elements */}
        <div className="absolute top-20 left-10 w-16 h-16 bg-white/5 rounded-xl backdrop-blur-md rotate-12 hidden lg:block"></div>
        <div className="absolute bottom-20 right-16 w-20 h-20 bg-white/5 rounded-full backdrop-blur-md hidden lg:block"></div>

        <div className="container relative mx-auto px-4 lg:px-8">
          <ScrollAnimator>

            <div className="max-w-5xl mx-auto text-center">

              {/* 🏷️ Tagline Badge */}
              <div className="inline-block mb-6 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-sm text-muted-foreground">
                Premium Beverage Brand
              </div>

              {/* 🧠 Heading */}
              <h1 className="text-4xl lg:text-7xl font-heading font-bold leading-[1.1] tracking-tight">

                <span className="block text-foreground">
                  Crafted for
                </span>

                <span className="block text-gradient-red">
                  Extraordinary Taste
                </span>

                <span className="block text-foreground mt-2 text-2xl lg:text-4xl font-medium">
                  About Javaj
                </span>

              </h1>

              {/* 📄 Description */}
              <p className="text-muted-foreground mt-8 text-lg lg:text-xl leading-relaxed max-w-2xl mx-auto">
                A brand redefining beverages through innovation, precision, and
                premium quality — delivering experiences that energize, refresh,
                and elevate everyday living.
              </p>

              {/* 🔘 CTA Buttons */}
              <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
                <button className="px-6 py-3 rounded-xl bg-primary text-white font-medium shadow-lg hover:scale-105 transition">
                  Explore Products
                </button>

                <button className="px-6 py-3 rounded-xl border border-white/20 backdrop-blur-md hover:bg-white/10 transition">
                  Learn More
                </button>
              </div>

            </div>

          </ScrollAnimator>
        </div>
      </section>

      {/* 🔥 MISSION & VISION - PREMIUM */}
      <section className="relative py-24 lg:py-32 overflow-hidden">

        {/* 🌈 Background Glow */}
        <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 via-transparent to-orange-500/10 blur-3xl"></div>

        <div className="container relative mx-auto px-4 lg:px-8">

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

            {/* 🔴 MISSION */}
            <ScrollAnimator animation="fadeLeft">
              <div className="relative">

                {/* Big Background Text */}
                <span className="absolute top-0 left-0 -translate-y-1/2 text-[60px] sm:text-[80px] lg:text-[120px] font-bold text-white/5 select-none pointer-events-none whitespace-nowrap">
                  Mission
                </span>

                {/* Content */}
                <div className="relative z-10 pt-16 sm:pt-20 lg:pt-24">

                  {/* Small Label */}
                  <p className="text-sm uppercase tracking-widest text-primary mb-3">
                    Our Purpose
                  </p>

                  {/* Title */}
                  <h2 className="text-3xl lg:text-5xl font-heading font-bold leading-tight">
                    Driving Innovation <br />
                    in Every Sip
                  </h2>

                  {/* Line Accent */}
                  <div className="w-16 h-[3px] bg-gradient-to-r from-red-500 to-orange-500 mt-5 mb-6"></div>

                  {/* Description */}
                  <p className="text-muted-foreground text-lg leading-relaxed max-w-xl">
                    our mission is to bring consistency, care, and
                    creativity to daily essentials. We strive to
                    deliver a diverse range of products that meet
                    the evolving needs of modern families,
                    blending traditional values with
                    forward-thinking solutions. Through
                    excellence in quality, sustainable practices,
                    and a customer-first approach, we aim to
                    make every Javaj product a symbol of trust
                    and value in households.
                  </p>

                </div>
              </div>
            </ScrollAnimator>

            {/* 🟠 VISION */}
            <ScrollAnimator animation="fadeRight">
              <div className="relative">

                {/* Big Background Text */}
                <span className="absolute top-0 left-0 -translate-y-1/2 text-[60px] sm:text-[80px] lg:text-[120px] font-bold text-white/5 select-none pointer-events-none whitespace-nowrap">
                  Vision
                </span>

                {/* Glass Card */}
                <div className="relative z-10 pt-16 sm:pt-20 lg:pt-24">

                  <div className="glass rounded-2xl p-8 lg:p-10">

                    {/* Title */}
                    <h2 className="text-2xl lg:text-4xl font-bold text-gradient-red">
                      Shaping the Future of Beverages
                    </h2>

                    {/* Description */}
                    <p className="text-muted-foreground mt-6 text-lg leading-relaxed">
                      To be a trusted household name that
                      enhances everyday living through
                      high-quality, accessible, and innovative
                      products that nourish, care, and inspire
                    </p>

                    {/* Highlight Tag */}
                    <div className="mt-6 inline-block px-4 py-2 rounded-full bg-white/10 backdrop-blur-md text-sm text-muted-foreground">
                      Global • Premium • Sustainable
                    </div>

                  </div>

                </div>

              </div>
            </ScrollAnimator>

          </div>

        </div>
      </section>


      {/* 🔥 VALUES SECTION - PREMIUM */}
      <section className="relative py-24 lg:py-32 overflow-hidden">

        {/* 🌈 Background Glow */}
        <div className="absolute inset-0 bg-gradient-to-tr from-red-500/10 via-transparent to-orange-500/10 blur-3xl"></div>

        <div className="container relative mx-auto px-4 lg:px-8">

          {/* Heading */}
          <ScrollAnimator>
            <h2 className="text-3xl lg:text-6xl font-heading font-bold text-center mb-20">
              Our <span className="text-gradient-red">Values</span>
            </h2>
          </ScrollAnimator>

          {/* Bento Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

            {values.map((v, i) => (
              <ScrollAnimator key={i} delay={i * 0.1}>
                <div className="group relative rounded-3xl p-[1px] bg-gradient-to-br from-white/10 to-white/5 hover:from-red-500/40 hover:to-orange-500/20 transition-all duration-500">

                  {/* Card */}
                  <div className="relative glass rounded-3xl p-8 lg:p-10 h-full overflow-hidden transition-all duration-500 group-hover:scale-[1.04]">

                    {/* 🔢 Number Badge */}
                    <span className="absolute top-5 right-6 text-4xl font-bold text-white/5">
                      0{i + 1}
                    </span>

                    {/* ✨ Glow Hover Effect */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-br from-red-500/10 to-orange-500/10"></div>

                    {/* Content */}
                    <div className="relative z-10">

                      {/* Title */}
                      <h3 className="text-xl lg:text-2xl font-bold text-foreground mb-3">
                        {v.title}
                      </h3>

                      {/* Accent Line */}
                      <div className="w-10 h-[2px] bg-gradient-to-r from-red-500 to-orange-500 mb-4"></div>

                      {/* Description */}
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {v.desc}
                      </p>

                    </div>

                  </div>
                </div>
              </ScrollAnimator>
            ))}

          </div>

        </div>
      </section>

    </Layout>
  );
};

export default About;