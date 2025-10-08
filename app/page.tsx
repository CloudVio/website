import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Cloud, Users, BookOpen, Zap, MessageSquare, Award, ArrowRight, ExternalLink } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border sticky top-0 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Image src="/logo.png" alt="Logo" width={48} height={48} className="h-12 w-12 object-contain" />
            <span className="text-xl font-bold">Cloud Togo</span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="#features" className="text-sm font-medium hover:text-primary transition-colors">
              Fonctionnalités
            </Link>
            <Link href="#community" className="text-sm font-medium hover:text-primary transition-colors">
              Communauté
            </Link>
            <Link
              href="https://blog.example.com"
              target="_blank"
              className="text-sm font-medium hover:text-primary transition-colors flex items-center gap-1"
            >
              Blog <ExternalLink className="h-3 w-3" />
            </Link>
            <Button variant="outline" size="sm">
              Se connecter
            </Button>
            <Button size="sm" asChild>
              <Link href="/join">Rejoindre</Link>
            </Button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 md:py-32">
        <div className="max-w-4xl mx-auto text-center">
          <Badge className="mb-4" variant="secondary">
            Gratuit • 5 000+ Passionnés du Cloud
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance">
            La Communauté Togolaise du Cloud Computing
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 text-pretty max-w-2xl mx-auto">
            Rejoignez la communauté des passionnés togolais du cloud computing. Partagez vos connaissances, résolvez des
            problèmes ensemble et développez vos compétences dans le cloud.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="text-base" asChild>
              <Link href="/join">
                Rejoindre Gratuitement <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="text-base bg-transparent">
              Explorer la Communauté
            </Button>
          </div>
          <div className="mt-12 grid grid-cols-3 gap-8 max-w-2xl mx-auto">
            <div>
              <div className="text-3xl font-bold text-primary">5K+</div>
              <div className="text-sm text-muted-foreground">Membres</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary">10K+</div>
              <div className="text-sm text-muted-foreground">Discussions</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary">24/7</div>
              <div className="text-sm text-muted-foreground">Entraide</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="bg-muted/30 py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Tout ce dont vous avez besoin pour réussir</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Des fonctionnalités puissantes pour vous aider à vous connecter, apprendre et progresser dans le cloud
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <MessageSquare className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Discussions Actives</h3>
              <p className="text-muted-foreground">
                Participez à des conversations en temps réel avec des experts et des pairs sur toutes les plateformes
                cloud
              </p>
            </Card>
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="h-12 w-12 rounded-lg bg-secondary/10 flex items-center justify-center mb-4">
                <BookOpen className="h-6 w-6 text-secondary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Ressources d'Apprentissage</h3>
              <p className="text-muted-foreground">
                Accédez à des tutoriels, guides et meilleures pratiques sélectionnés par des leaders de l'industrie
              </p>
            </Card>
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                <Zap className="h-6 w-6 text-accent" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Solutions Rapides</h3>
              <p className="text-muted-foreground">
                Obtenez des réponses rapides à vos défis cloud de la part de professionnels expérimentés
              </p>
            </Card>
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Événements de Réseautage</h3>
              <p className="text-muted-foreground">
                Participez à des meetups virtuels, webinaires et conférences pour élargir votre réseau
              </p>
            </Card>
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="h-12 w-12 rounded-lg bg-secondary/10 flex items-center justify-center mb-4">
                <Award className="h-6 w-6 text-secondary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Certifications</h3>
              <p className="text-muted-foreground">
                Gagnez des badges et de la reconnaissance pour vos contributions et votre expertise
              </p>
            </Card>
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                <Cloud className="h-6 w-6 text-accent" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Multi-Cloud</h3>
              <p className="text-muted-foreground">Couverture d'AWS, Azure, GCP et des technologies cloud émergentes</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Community Section */}
      <section id="community" className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                  Construite par la Communauté, pour la Communauté
                </h2>
                <p className="text-lg text-muted-foreground mb-6">
                  Cloud Togo est plus qu'une simple plateforme—c'est un écosystème dynamique où les passionnés togolais
                  du cloud s'entraident pour réussir. Des débutants aux experts, chacun a sa voix.
                </p>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <div className="h-2 w-2 rounded-full bg-primary" />
                    </div>
                    <div>
                      <div className="font-semibold">Discussions Menées par des Experts</div>
                      <div className="text-sm text-muted-foreground">
                        Apprenez auprès d'architectes et d'ingénieurs cloud certifiés
                      </div>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <div className="h-2 w-2 rounded-full bg-primary" />
                    </div>
                    <div>
                      <div className="font-semibold">Opportunités de Carrière</div>
                      <div className="text-sm text-muted-foreground">
                        Connectez-vous avec des recruteurs et découvrez des opportunités d'emploi
                      </div>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <div className="h-2 w-2 rounded-full bg-primary" />
                    </div>
                    <div>
                      <div className="font-semibold">Projets Open Source</div>
                      <div className="text-sm text-muted-foreground">
                        Collaborez sur des outils et utilitaires cloud communautaires
                      </div>
                    </div>
                  </li>
                </ul>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <Card className="p-6 bg-primary text-primary-foreground">
                  <div className="text-4xl font-bold mb-2">98%</div>
                  <div className="text-sm opacity-90">Satisfaction</div>
                </Card>
                <Card className="p-6 bg-secondary text-secondary-foreground">
                  <div className="text-4xl font-bold mb-2">500+</div>
                  <div className="text-sm opacity-90">Actifs Quotidiens</div>
                </Card>
                <Card className="p-6 bg-accent text-accent-foreground">
                  <div className="text-4xl font-bold mb-2">50+</div>
                  <div className="text-sm opacity-90">Experts</div>
                </Card>
                <Card className="p-6 bg-card border-2 border-primary">
                  <div className="text-4xl font-bold mb-2 text-primary">30min</div>
                  <div className="text-sm text-muted-foreground">Temps de Réponse</div>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-muted/30 py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Aimé par les Professionnels du Cloud</h2>
            <p className="text-lg text-muted-foreground">Découvrez ce que nos membres disent de nous</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            <Card className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                  KA
                </div>
                <div>
                  <div className="font-semibold">Koffi Amouzou</div>
                  <div className="text-sm text-muted-foreground">Architecte Cloud</div>
                </div>
              </div>
              <p className="text-muted-foreground">
                "Cloud Togo a été déterminant dans ma croissance professionnelle. La communauté est incroyablement
                solidaire et compétente."
              </p>
            </Card>
            <Card className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-12 w-12 rounded-full bg-secondary/10 flex items-center justify-center text-secondary font-bold">
                  EA
                </div>
                <div>
                  <div className="font-semibold">Esinam Agbeko</div>
                  <div className="text-sm text-muted-foreground">Ingénieure DevOps</div>
                </div>
              </div>
              <p className="text-muted-foreground">
                "J'ai appris plus ici en 6 mois que pendant des années d'apprentissage en solo. Les perspectives du
                monde réel sont inestimables."
              </p>
            </Card>
            <Card className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-12 w-12 rounded-full bg-accent/10 flex items-center justify-center text-accent font-bold">
                  YD
                </div>
                <div>
                  <div className="font-semibold">Yao Djibril</div>
                  <div className="text-sm text-muted-foreground">Ingénieur Solutions</div>
                </div>
              </div>
              <p className="text-muted-foreground">
                "Les opportunités de réseautage à elles seules en valent la peine. J'ai rencontré des professionnels
                incroyables et décroché mon emploi de rêve!"
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <Card className="max-w-4xl mx-auto p-8 md:p-12 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 border-2">
            <div className="text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Prêt à Rejoindre Gratuitement?</h2>
              <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                Commencez à vous connecter avec des passionnés du cloud aujourd'hui. C'est complètement gratuit et prend
                moins d'une minute.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="text-base" asChild>
                  <Link href="/join">
                    Créer un Compte Gratuit <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="text-base bg-transparent" asChild>
                  <Link href="https://blog.example.com" target="_blank">
                    Lire Notre Blog <ExternalLink className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
              <p className="text-sm text-muted-foreground mt-6">
                100% Gratuit Pour Toujours • Aucune Carte de Crédit Requise • Rejoignez 5 000+ Membres
              </p>
            </div>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Image src="/logo.png" alt="Logo" width={32} height={32} className="h-8 w-8 object-contain" />
                <span className="font-bold">Cloud Togo</span>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                La communauté togolaise des passionnés du cloud computing.
              </p>
              <div className="flex items-center gap-3">
                <Link
                  href="https://discord.gg/cloudtogo"
                  target="_blank"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  aria-label="Discord"
                >
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515a.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0a12.64 12.64 0 0 0-.617-1.25a.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057a19.9 19.9 0 0 0 5.993 3.03a.078.078 0 0 0 .084-.028a14.09 14.09 0 0 0 1.226-1.994a.076.076 0 0 0-.041-.106a13.107 13.107 0 0 1-1.872-.892a.077.077 0 0 1-.008-.128a10.2 10.2 0 0 0 .372-.292a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127a12.299 12.299 0 0 1-1.873.892a.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028a19.839 19.839 0 0 0 6.002-3.03a.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.956-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.955-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.946 2.418-2.157 2.418z" />
                  </svg>
                </Link>
                <Link
                  href="https://x.com/cloudtogo"
                  target="_blank"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  aria-label="X (Twitter)"
                >
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </Link>
                <Link
                  href="https://linkedin.com/company/cloudtogo"
                  target="_blank"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  aria-label="LinkedIn"
                >
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </Link>
              </div>
            </div>
            <div>
              <h3 className="font-semibold mb-3">Communauté</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Discussions
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Événements
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Membres
                  </Link>
                </li>
                <li>
                  <Link
                    href="https://blog.example.com"
                    target="_blank"
                    className="hover:text-foreground transition-colors flex items-center gap-1"
                  >
                    Blog <ExternalLink className="h-3 w-3" />
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-3">Ressources</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Documentation
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Tutoriels
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    API
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Support
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-3">À Propos</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Notre Mission
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Carrières
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Confidentialité
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Conditions
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>© 2025 Cloud Togo. Tous droits réservés.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
