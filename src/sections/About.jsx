import { Code2, Layout, Zap, Smartphone } from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Modern React",
    description:
      "Building dynamic, component-based UIs using the latest React hooks and features.",
  },
  {
    icon: Layout,
    title: "Responsive Design",
    description:
      "Ensuring seamless experiences across all devices, from mobile to ultra-wide desktops.",
  },
  {
    icon: Zap,
    title: "Performance",
    description: "Writing optimized code for fast load times and smooth user interactions.",
  },
  {
    icon: Smartphone,
    title: "Mobile First",
    description:
      "Prioritizing mobile accessibility and touch-friendly interface logic.",
  },
];

export const About = () => {
  return (
    <section id="about" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column */}
          <div className="space-y-8">
            <div className="animate-fade-in">
              <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">
                The Journey
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold leading-tight animate-fade-in animation-delay-100 text-secondary-foreground">
              Passionate about
              <span className="font-serif italic font-normal text-white">
                {" "}
                Frontend Excellence.
              </span>
            </h2>

            <div className="space-y-4 text-muted-foreground animate-fade-in animation-delay-200">
              <p>
                I am a Computer Science Engineer from Dr. M.G.R. University with 
                a deep-rooted passion for creating visually stunning and highly 
                interactive digital experiences.
              </p>
              <p>
                While my academic background gave me a strong foundation in 
                software logic and engineering principles, I discovered my true 
                calling in Frontend Development. I recently specialized in 
                modern web technologies through intensive training at GUVI.
              </p>
              <p>
                My focus is entirely on the user-facing side of the web. I enjoy 
                transforming complex problems into elegant, pixel-perfect 
                interfaces using Javascript, React and TailwindCSS. 
                I am constantly learning and refining my craft to build products 
                that are as functional as they are beautiful.
              </p>
            </div>

            <div className="glass rounded-2xl p-6 glow-border animate-fade-in animation-delay-300">
              <p className="text-lg font-medium italic text-foreground">
                "My mission is to master the art of Frontend, building interfaces 
                that feel intuitive and experiences that users remember."
              </p>
            </div>
          </div>

          {/* Right Column - Highlights */}
          <div className="grid sm:grid-cols-2 gap-6">
            {highlights.map((item, idx) => (
              <div
                key={idx}
                className="glass p-6 rounded-2xl animate-fade-in border border-white/5 hover:border-primary/50 transition-all duration-300"
                style={{ animationDelay: `${(idx + 1) * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 hover:bg-primary/20 transition-colors">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};