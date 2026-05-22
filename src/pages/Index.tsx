import { Link } from 'react-router-dom';
import { ArrowRight, Activity, Brain, Shield, Stethoscope, Sparkles, LayoutDashboard, HeartPulse, MapPin, Pill, FileText, Phone, Share2, Siren, UserRound } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Header } from '@/components/Header';
import { Disclaimer } from '@/components/Disclaimer';

const features = [
  {
    icon: Brain,
    title: 'AI-Powered Analysis',
    description: 'Advanced pattern matching algorithm analyzes your symptoms against our varied medical database.',
  },
  {
    icon: Shield,
    title: 'Comprehensive Precautions',
    description: 'Get detailed safety measures and preventive steps tailored for each predicted condition.',
  },
  {
    icon: Stethoscope,
    title: 'Specialist Recommendations',
    description: 'Receive instant guidance on which medical specialist to consult for your specific symptoms.',
  },
];

const Index = () => {
  return (
    <div className="min-h-screen gradient-hero selection:bg-primary/20">
      <Header />

      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden pt-12 pb-20 lg:pt-32 lg:pb-40">
          {/* Decorative Background Elements */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-[-10%] left-[-10%] h-[500px] w-[500px] rounded-full bg-primary/5 blur-[100px] animate-pulse-subtle" />
            <div className="absolute bottom-[-10%] right-[-10%] h-[600px] w-[600px] rounded-full bg-blue-400/10 blur-[120px] animate-pulse-subtle" style={{ animationDelay: '2s' }} />
          </div>

          <div className="container relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">

              {/* Left Column: Text Content */}
              <div className="text-center lg:text-left">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/50 dark:bg-white/10 border border-primary/20 backdrop-blur-md mb-8 animate-fade-in shadow-sm">
                  <Sparkles className="h-4 w-4 text-primary fill-primary/20" />
                  <span className="text-sm font-semibold text-foreground/80">
                    Next-Gen Health Assessment
                  </span>
                </div>

                <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-foreground mb-8 animate-fade-in leading-[1.1]" style={{ animationDelay: '100ms' }}>
                  Your Health, <br />
                  <span className="text-gradient">Decoded by AI</span>
                </h1>

                <p className="text-xl text-muted-foreground mb-10 leading-relaxed max-w-2xl mx-auto lg:mx-0 animate-fade-in" style={{ animationDelay: '200ms' }}>
                  Experience the future of personal healthcare. Analyze symptoms, track vitals, and get instant medical insights with our intelligent platform.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 animate-fade-in" style={{ animationDelay: '300ms' }}>
                  <Button asChild size="lg" className="h-14 px-8 text-base gradient-primary text-primary-foreground shadow-glow hover:scale-105 transition-transform rounded-2xl">
                    <Link to="/check">
                      <Activity className="h-5 w-5 mr-3" />
                      Check Symptoms
                    </Link>
                  </Button>
                  <Button asChild variant="outline" size="lg" className="h-14 px-8 text-base border-primary/20 hover:bg-primary/5 hover:text-primary rounded-2xl">
                    <Link to="/dashboard">
                      <LayoutDashboard className="h-5 w-5 mr-3" />
                      View Dashboard
                    </Link>
                  </Button>
                </div>
              </div>

              {/* Right Column: Visual Mockup */}
              <div className="relative animate-fade-in-up hidden lg:block" style={{ animationDelay: '400ms' }}>
                <div className="relative z-10 bg-white/40 dark:bg-black/40 backdrop-blur-xl border border-white/40 dark:border-white/10 rounded-3xl p-6 shadow-2xl rotate-[-2deg] hover:rotate-0 transition-transform duration-500">
                  {/* Mock UI Card */}
                  <div className="bg-card rounded-2xl border border-border/50 p-6 shadow-sm">
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                          <HeartPulse className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-semibold">Daily Health Score</h3>
                          <p className="text-xs text-muted-foreground">Updated just now</p>
                        </div>
                      </div>
                      <span className="text-2xl font-bold text-primary">98%</span>
                    </div>
                    <div className="space-y-3">
                      <div className="h-2 bg-secondary rounded-full overflow-hidden">
                        <div className="h-full bg-primary w-[98%] rounded-full" />
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Condition</span>
                        <span className="font-medium text-green-600">Excellent</span>
                      </div>
                    </div>
                  </div>

                  {/* Floating Elements */}
                  <div className="absolute -top-12 -right-12 bg-white dark:bg-zinc-900 p-4 rounded-2xl shadow-xl border border-white/20 animate-float">
                    <Activity className="h-8 w-8 text-blue-500" />
                  </div>
                  <div className="absolute -bottom-8 -left-8 bg-white dark:bg-zinc-900 p-4 rounded-2xl shadow-xl border border-white/20 animate-float" style={{ animationDelay: '1.5s' }}>
                    <Shield className="h-8 w-8 text-emerald-500" />
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-32 relative">
          <div className="container relative z-10">
            <div className="text-center mb-20 max-w-3xl mx-auto">
              <h2 className="font-display text-4xl font-bold text-foreground mb-6">
                Intelligent Healthcare Features
              </h2>
              <p className="text-lg text-muted-foreground">
                Our platform combines advanced algorithms with medical data to provide
                accurate insights and actionable health recommendations.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <div
                  key={feature.title}
                  className="glass-card p-8 rounded-3xl hover:shadow-glow transition-all duration-300 group animate-fade-in-up hover:-translate-y-1"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="h-16 w-16 rounded-2xl gradient-primary flex items-center justify-center mb-8 group-hover:scale-110 transition-transform shadow-soft">
                    <feature.icon className="h-8 w-8 text-primary-foreground" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-foreground mb-4">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Real-World Solutions Section */}
        <section className="py-24 bg-secondary/30 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-primary/5 to-transparent" />
          <div className="container relative z-10">

            {/* Emergency Action Bar */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
              <Button asChild variant="destructive" size="lg" className="h-24 flex flex-col gap-2 rounded-2xl shadow-lg hover:scale-105 transition-transform">
                <a href="tel:108">
                  <Siren className="h-8 w-8 animate-pulse" />
                  <span className="text-lg font-bold">Call 108</span>
                </a>
              </Button>

              <Button asChild variant="default" size="lg" className="h-24 flex flex-col gap-2 rounded-2xl shadow-lg hover:scale-105 transition-transform bg-blue-600 hover:bg-blue-700">
                <a href="https://www.google.com/maps/search/hospitals+near+me" target="_blank" rel="noopener noreferrer">
                  <MapPin className="h-8 w-8" />
                  <span className="text-lg font-bold">Nearest Hospital</span>
                </a>
              </Button>

              <Button
                variant="default"
                size="lg"
                className="h-24 flex flex-col gap-2 rounded-2xl shadow-lg hover:scale-105 transition-transform bg-emerald-600 hover:bg-emerald-700"
                onClick={() => toast.success("Location shared with emergency contacts!")}
              >
                <Share2 className="h-8 w-8" />
                <span className="text-lg font-bold">Share Location</span>
              </Button>

              <Button asChild variant="outline" size="lg" className="h-24 flex flex-col gap-2 rounded-2xl shadow-lg hover:scale-105 transition-transform border-2 border-primary/20">
                <a href="tel:">
                  <UserRound className="h-8 w-8 text-primary" />
                  <span className="text-lg font-bold text-primary">Emergency Contact</span>
                </a>
              </Button>
            </div>

            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-white/10 border border-primary/20 mb-6 shadow-sm">
                  <span className="text-sm font-semibold text-primary">Practical Solutions</span>
                </div>
                <h2 className="font-display text-4xl font-bold text-foreground mb-6">
                  Everyday Health Solutions
                </h2>
                <p className="text-lg text-muted-foreground mb-8 text-pretty">
                  Essential tools designed to simplify your healthcare journey and manage daily medical needs effectively.
                </p>

                <div className="space-y-6">
                  {[
                    {
                      icon: MapPin,
                      title: 'Find Nearby Care',
                      desc: 'Instantly locate the nearest hospitals and clinics based on your current location.'
                    },
                    {
                      icon: Pill,
                      title: 'Drug Interaction Check',
                      desc: 'Verify if your current medications are safe to take together with smart analysis.'
                    },
                    {
                      icon: FileText,
                      title: 'Digital Health Records',
                      desc: 'Securely store and access your medical history to share with doctors anytime.'
                    }
                  ].map((item, i) => (
                    <div key={i} className="flex gap-4 p-4 rounded-2xl bg-white/50 dark:bg-white/5 border border-border/50 hover:bg-white dark:hover:bg-white/10 transition-colors">
                      <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                        <item.icon className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg mb-1">{item.title}</h3>
                        <p className="text-muted-foreground text-sm">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative">
                <div className="relative z-10 grid gap-6">
                  <div className="p-6 rounded-3xl bg-white dark:bg-zinc-900 shadow-xl border border-border/40 animate-fade-in-up">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="h-10 w-10 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                        <MapPin className="h-5 w-5 text-red-500" />
                      </div>
                      <div>
                        <div className="font-semibold">City General Hospital</div>
                        <div className="text-xs text-muted-foreground">0.8 miles away • Open 24/7</div>
                      </div>
                      <Button asChild size="sm" variant="outline" className="ml-auto">
                        <a href="https://www.google.com/maps/search/hospitals+near+me" target="_blank" rel="noopener noreferrer">
                          Navigate
                        </a>
                      </Button>
                    </div>
                    <div className="h-24 rounded-xl bg-secondary w-full" />
                  </div>

                  <div className="p-6 rounded-3xl bg-white dark:bg-zinc-900 shadow-xl border border-border/40 animate-fade-in-up ml-12" style={{ animationDelay: '200ms' }}>
                    <div className="flex items-center gap-4 mb-4">
                      <div className="h-10 w-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                        <Pill className="h-5 w-5 text-blue-500" />
                      </div>
                      <div>
                        <div className="font-semibold">Interaction Alert</div>
                        <div className="text-xs text-muted-foreground">Aspirin + Ibuprofen</div>
                      </div>
                      <div className="ml-auto px-2 py-1 rounded text-xs bg-yellow-100 text-yellow-700 font-medium">Caution</div>
                    </div>
                    <p className="text-sm text-muted-foreground">Potential increase in bleeding risk. Consult your physician.</p>
                  </div>
                </div>

                {/* Decorative blob */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-primary/5 blur-[100px] z-0" />
              </div>
            </div>
          </div>
        </section>

        {/* Disclaimer Section */}
        <section className="pb-20 container">
          <Disclaimer />
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/40 py-12 bg-white/30 dark:bg-black/30 backdrop-blur-sm">
        <div className="container text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Activity className="h-6 w-6 text-primary" />
            <span className="font-display font-bold text-xl">MedAI</span>
          </div>
          <p className="text-sm text-muted-foreground mb-4">
            © 2024 MedAI Symptom Checker — Final Year Engineering Project
          </p>
          <div className="flex justify-center gap-6">
            <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">Terms of Service</a>
            <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
