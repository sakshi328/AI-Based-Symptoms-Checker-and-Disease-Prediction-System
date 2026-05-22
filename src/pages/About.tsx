import { Brain, Code, Database, Users, Shield, Lightbulb, GraduationCap, BookOpen } from 'lucide-react';
import { Header } from '@/components/Header';
import { Disclaimer } from '@/components/Disclaimer';

const teamMembers = [
  { name: 'Team Member 1', role: 'Project Lead & Frontend Developer', avatar: '👨‍💻' },
  { name: 'Team Member 2', role: 'Backend Developer & Database Design', avatar: '👩‍💻' },
  { name: 'Team Member 3', role: 'UI/UX Designer & Documentation', avatar: '🎨' },
  { name: 'Team Member 4', role: 'Testing & Quality Assurance', avatar: '🔍' },
];

const technologies = [
  { name: 'React', description: 'Frontend library for building user interfaces', icon: Code },
  { name: 'TypeScript', description: 'Type-safe JavaScript for better code quality', icon: Shield },
  { name: 'Tailwind CSS', description: 'Utility-first CSS framework for styling', icon: Lightbulb },
  { name: 'Vite', description: 'Next-generation frontend build tool', icon: Database },
];

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container py-8">
        <div className="max-w-4xl mx-auto animate-fade-in">
          {/* Page Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent border border-primary/20 mb-4">
              <GraduationCap className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-foreground">Final Year Engineering Project</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-3">
              About This Project
            </h1>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Learn about the methodology, algorithm, and team behind the MedAI Symptom Checker
            </p>
          </div>

          {/* Project Overview */}
          <section className="mb-12">
            <div className="bg-card rounded-2xl border border-border/50 p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-10 w-10 rounded-xl gradient-primary flex items-center justify-center">
                  <BookOpen className="h-5 w-5 text-primary-foreground" />
                </div>
                <h2 className="font-display text-2xl font-bold text-foreground">Project Overview</h2>
              </div>
              <div className="prose prose-sm max-w-none text-muted-foreground">
                <p className="mb-4">
                  The <strong>AI Symptom Checker and Disease Prediction Web Application</strong> is a comprehensive 
                  health assessment tool developed as a Final Year Engineering Project. This application demonstrates 
                  the potential of AI-powered systems in healthcare while maintaining strict educational boundaries.
                </p>
                <p className="mb-4">
                  The system allows users to select symptoms they are experiencing and receives intelligent predictions 
                  about potential health conditions, along with precautionary measures, medicine suggestions, and 
                  recommendations for specialist consultations.
                </p>
                <p>
                  <strong>Important:</strong> This application uses mock data and pattern-matching algorithms to 
                  simulate AI behavior. It is designed purely for educational demonstration and should never be 
                  used for actual medical diagnosis.
                </p>
              </div>
            </div>
          </section>

          {/* Algorithm Explanation */}
          <section className="mb-12">
            <div className="bg-card rounded-2xl border border-border/50 p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-10 w-10 rounded-xl gradient-primary flex items-center justify-center">
                  <Brain className="h-5 w-5 text-primary-foreground" />
                </div>
                <h2 className="font-display text-2xl font-bold text-foreground">Prediction Algorithm</h2>
              </div>
              
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-foreground mb-2">How It Works</h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    The prediction engine uses a weighted pattern-matching algorithm to analyze user-selected 
                    symptoms against a predefined disease database. Here's the step-by-step process:
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex gap-4">
                    <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold text-sm flex-shrink-0">
                      1
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground">Symptom Collection</h4>
                      <p className="text-sm text-muted-foreground">
                        User selects multiple symptoms from categorized options (General, Respiratory, 
                        Digestive, Neurological, Skin, Musculoskeletal, Urinary, Cardiovascular).
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold text-sm flex-shrink-0">
                      2
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground">Pattern Matching</h4>
                      <p className="text-sm text-muted-foreground">
                        For each disease in the database, the algorithm calculates the intersection 
                        of user symptoms and disease symptoms.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold text-sm flex-shrink-0">
                      3
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground">Confidence Calculation</h4>
                      <p className="text-sm text-muted-foreground">
                        A weighted formula calculates confidence score:
                      </p>
                      <div className="mt-2 p-3 bg-accent/50 rounded-lg font-mono text-sm">
                        Confidence = (Disease Match × 0.6) + (User Match × 0.4)
                      </div>
                      <p className="text-sm text-muted-foreground mt-2">
                        Where <strong>Disease Match</strong> = percentage of disease symptoms matched by user, 
                        and <strong>User Match</strong> = percentage of user symptoms matching the disease.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold text-sm flex-shrink-0">
                      4
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground">Filtering & Ranking</h4>
                      <p className="text-sm text-muted-foreground">
                        Results with confidence ≥ 30% are included and sorted in descending order 
                        by confidence score.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Technology Stack */}
          <section className="mb-12">
            <h2 className="font-display text-2xl font-bold text-foreground mb-6 text-center">Technology Stack</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {technologies.map((tech) => (
                <div key={tech.name} className="bg-card rounded-xl border border-border/50 p-5 hover:shadow-soft transition-shadow">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <tech.icon className="h-5 w-5 text-primary" />
                    </div>
                    <h3 className="font-semibold text-foreground">{tech.name}</h3>
                  </div>
                  <p className="text-sm text-muted-foreground">{tech.description}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Team Section */}
          <section className="mb-12">
            <div className="bg-card rounded-2xl border border-border/50 p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-10 w-10 rounded-xl gradient-primary flex items-center justify-center">
                  <Users className="h-5 w-5 text-primary-foreground" />
                </div>
                <h2 className="font-display text-2xl font-bold text-foreground">Project Team</h2>
              </div>
              
              <div className="grid sm:grid-cols-2 gap-4">
                {teamMembers.map((member, index) => (
                  <div key={index} className="flex items-center gap-4 p-4 rounded-xl bg-accent/30 border border-border/30">
                    <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-2xl">
                      {member.avatar}
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground">{member.name}</h4>
                      <p className="text-sm text-muted-foreground">{member.role}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <p className="text-sm text-muted-foreground mt-6 text-center italic">
                Note: Update team member names and roles as per your actual project team.
              </p>
            </div>
          </section>

          {/* Future Scope */}
          <section className="mb-12">
            <div className="bg-card rounded-2xl border border-border/50 p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-10 w-10 rounded-xl gradient-primary flex items-center justify-center">
                  <Lightbulb className="h-5 w-5 text-primary-foreground" />
                </div>
                <h2 className="font-display text-2xl font-bold text-foreground">Future Scope</h2>
              </div>
              
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  Integration with real Machine Learning models trained on medical datasets
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  Backend API integration for dynamic symptom-disease mapping
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  Real-time doctor appointment booking system integration
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  User authentication and personalized health tracking
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  Integration with pharmacy APIs for medicine availability and ordering
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  Multi-language support for wider accessibility
                </li>
              </ul>
            </div>
          </section>

          {/* Disclaimer */}
          <Disclaimer />
        </div>
      </main>
    </div>
  );
};

export default AboutPage;
