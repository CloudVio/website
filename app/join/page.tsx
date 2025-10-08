import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { ArrowLeft, Check } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function JoinPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <Image src="/logo.png" alt="Logo" width={48} height={48} className="h-12 w-12 object-contain" />
            <span className="text-xl font-bold">Cloud Togo</span>
          </Link>
          <Button variant="ghost" size="sm" asChild>
            <Link href="/" className="flex items-center gap-2">
              <ArrowLeft className="h-4 w-4" />
              Retour
            </Link>
          </Button>
        </div>
      </header>

      {/* Join Form Section */}
      <section className="container mx-auto px-4 py-12 md:py-20">
        <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-12 items-start">
          {/* Left Column - Benefits */}
          <div className="lg:sticky lg:top-24">
            <h1 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Rejoignez la Communauté Cloud Togo</h1>
            <p className="text-lg text-muted-foreground mb-8">
              Faites partie de la communauté togolaise des passionnés du cloud computing. C'est complètement gratuit,
              pour toujours.
            </p>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Check className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <div className="font-semibold">Accès Instantané</div>
                  <div className="text-sm text-muted-foreground">
                    Rejoignez les discussions et connectez-vous avec 5 000+ passionnés du cloud immédiatement
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Check className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <div className="font-semibold">Ressources d'Experts</div>
                  <div className="text-sm text-muted-foreground">
                    Accédez à des tutoriels, guides et meilleures pratiques de leaders de l'industrie
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Check className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <div className="font-semibold">Croissance de Carrière</div>
                  <div className="text-sm text-muted-foreground">
                    Réseautez avec des recruteurs, découvrez des opportunités d'emploi et faites progresser votre
                    carrière
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Check className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <div className="font-semibold">Entraide 24/7</div>
                  <div className="text-sm text-muted-foreground">
                    Obtenez de l'aide à tout moment de notre communauté active d'experts cloud
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 p-4 bg-muted/50 rounded-lg border border-border">
              <p className="text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">100% Gratuit Pour Toujours</span> • Aucune carte de
                crédit requise • Aucun frais caché
              </p>
            </div>
          </div>

          {/* Right Column - Form */}
          <Card className="p-6 md:p-8">
            <h2 className="text-2xl font-bold mb-6">Créez Votre Compte Gratuit</h2>

            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">Prénom</Label>
                  <Input id="firstName" placeholder="Koffi" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Nom</Label>
                  <Input id="lastName" placeholder="Amouzou" required />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Adresse Email</Label>
                <Input id="email" type="email" placeholder="koffi@example.com" required />
              </div>

              <div className="space-y-2">
                <Label htmlFor="username">Nom d'utilisateur</Label>
                <Input id="username" placeholder="koffiamouzou" required />
                <p className="text-xs text-muted-foreground">Ce sera votre nom d'affichage public</p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Mot de passe</Label>
                <Input id="password" type="password" placeholder="••••••••" required />
                <p className="text-xs text-muted-foreground">Doit contenir au moins 8 caractères</p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="role">Votre Rôle</Label>
                <select
                  id="role"
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  required
                >
                  <option value="">Sélectionnez votre rôle</option>
                  <option value="cloud-engineer">Ingénieur Cloud</option>
                  <option value="cloud-architect">Architecte Cloud</option>
                  <option value="devops-engineer">Ingénieur DevOps</option>
                  <option value="solutions-architect">Architecte Solutions</option>
                  <option value="developer">Développeur</option>
                  <option value="student">Étudiant</option>
                  <option value="other">Autre</option>
                </select>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-2">
                  <Checkbox id="terms" required />
                  <label htmlFor="terms" className="text-sm text-muted-foreground leading-relaxed cursor-pointer">
                    J'accepte les{" "}
                    <Link href="#" className="text-primary hover:underline">
                      Conditions d'Utilisation
                    </Link>{" "}
                    et la{" "}
                    <Link href="#" className="text-primary hover:underline">
                      Politique de Confidentialité
                    </Link>
                  </label>
                </div>

                <div className="flex items-start gap-2">
                  <Checkbox id="newsletter" />
                  <label htmlFor="newsletter" className="text-sm text-muted-foreground leading-relaxed cursor-pointer">
                    Envoyez-moi des mises à jour sur les événements communautaires, les nouvelles fonctionnalités et les
                    ressources cloud
                  </label>
                </div>
              </div>

              <Button type="submit" size="lg" className="w-full">
                Créer un Compte Gratuit
              </Button>

              <p className="text-center text-sm text-muted-foreground">
                Vous avez déjà un compte?{" "}
                <Link href="#" className="text-primary hover:underline font-medium">
                  Se connecter
                </Link>
              </p>
            </form>
          </Card>
        </div>
      </section>
    </div>
  )
}
