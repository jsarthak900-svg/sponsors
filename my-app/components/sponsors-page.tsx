"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface Sponsor {
  id: number
  name: string
  logo: string
  description: string
  tier: "platinum" | "gold" | "silver" | "bronze"
  website: string
}

const sponsors: Sponsor[] = [
  {
    id: 1,
    name: "TechCorp Industries",
    logo: "/modern-tech-logo.png",
    description: "Leading technology solutions provider supporting innovation in education.",
    tier: "platinum",
    website: "https://techcorp.com",
  },
  {
    id: 2,
    name: "Digital Dynamics",
    logo: "/digital-agency-logo.png",
    description: "Creative digital agency empowering the next generation of developers.",
    tier: "gold",
    website: "https://digitaldynamics.com",
  },
  {
    id: 3,
    name: "Code Academy Pro",
    logo: "/coding-education-logo.png",
    description: "Premium coding education platform for aspiring programmers.",
    tier: "gold",
    website: "https://codeacademypro.com",
  },
  {
    id: 4,
    name: "StartUp Hub",
    logo: "/startup-incubator-logo.png",
    description: "Startup incubator fostering entrepreneurial spirit in students.",
    tier: "silver",
    website: "https://startuphub.com",
  },
  {
    id: 5,
    name: "Innovation Labs",
    logo: "/innovation-lab-logo.png",
    description: "Research and development lab pushing the boundaries of technology.",
    tier: "silver",
    website: "https://innovationlabs.com",
  },
  {
    id: 6,
    name: "Future Systems",
    logo: "/futuristic-systems-logo.png",
    description: "Building tomorrow's technology solutions today.",
    tier: "bronze",
    website: "https://futuresystems.com",
  },
]

const tierColors = {
  platinum: "tier-platinum", // Using new tier classes
  gold: "tier-gold",
  silver: "tier-silver",
  bronze: "tier-bronze",
}

const tierGlow = {
  platinum: "hover:shadow-[0_0_30px_theme(colors.chart.5)] mega-glow",
  gold: "hover:shadow-[0_0_30px_theme(colors.primary)] mega-glow",
  silver: "hover:shadow-[0_0_30px_theme(colors.chart.4)] mega-glow",
  bronze: "hover:shadow-[0_0_30px_theme(colors.accent)] mega-glow",
}

export default function SponsorsPage() {
  const [selectedTier, setSelectedTier] = useState<string>("all")

  const filteredSponsors =
    selectedTier === "all" ? sponsors : sponsors.filter((sponsor) => sponsor.tier === selectedTier)

  return (
    <div className="min-h-screen">
      {/* Header Section */}
      <header className="relative overflow-hidden">
        <div className="relative container mx-auto px-4 py-16 text-center">
          <h1 className="text-4xl md:text-6xl font-bold font-sans mb-6 flashy-text neon-text">{"SPONSORS"}</h1>
          <p className="text-xl md:text-2xl text-foreground max-w-3xl mx-auto leading-relaxed neon-glow">
            {
              "Meet the incredible partners powering our college club's mission to innovate, create, and dominate the tech scene."
            }
          </p>
        </div>
      </header>

      {/* Filter Section */}
      <section className="container mx-auto px-4 py-8">
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <Button
            variant={selectedTier === "all" ? "default" : "outline"}
            onClick={() => setSelectedTier("all")}
            className="bg-primary text-primary-foreground hover:bg-primary/80 border-primary neon-glow gta-button mega-glow"
          >
            {"ALL SPONSORS"}
          </Button>
          <Button
            variant={selectedTier === "platinum" ? "default" : "outline"}
            onClick={() => setSelectedTier("platinum")}
            className="bg-chart-5 text-black hover:bg-chart-5/80 border-chart-5 gta-button mega-glow"
          >
            {"PLATINUM"}
          </Button>
          <Button
            variant={selectedTier === "gold" ? "default" : "outline"}
            onClick={() => setSelectedTier("gold")}
            className="bg-primary text-primary-foreground hover:bg-primary/80 border-primary gta-button mega-glow"
          >
            {"GOLD"}
          </Button>
          <Button
            variant={selectedTier === "silver" ? "default" : "outline"}
            onClick={() => setSelectedTier("silver")}
            className="bg-chart-4 text-primary-foreground hover:bg-chart-4/80 border-chart-4 gta-button"
          >
            {"SILVER"}
          </Button>
          <Button
            variant={selectedTier === "bronze" ? "default" : "outline"}
            onClick={() => setSelectedTier("bronze")}
            className="bg-accent text-primary-foreground hover:bg-accent/80 border-accent gta-button"
          >
            {"BRONZE"}
          </Button>
        </div>
      </section>

      {/* Sponsors Grid */}
      <section className="container mx-auto px-4 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredSponsors.map((sponsor) => (
            <Card
              key={sponsor.id}
              className={`bg-card border-2 ${tierColors[sponsor.tier]} transition-all duration-500 hover:scale-105 ${tierGlow[sponsor.tier]} hover:border-opacity-100 border-opacity-50 sponsor-card`}
            >
              <CardHeader className="text-center">
                <div className="flex justify-center mb-4">
                  <img
                    src={sponsor.logo || "/placeholder.svg"}
                    alt={`${sponsor.name} logo`}
                    className="h-16 w-auto object-contain transition-all duration-300 hover:scale-110 hover:brightness-125"
                  />
                </div>
                <CardTitle className="text-2xl font-bold font-sans text-white neon-text-strong drop-shadow-[0_0_10px_rgba(255,255,255,0.8)]">
                  {sponsor.name}
                </CardTitle>
                <div
                  className={`inline-block px-3 py-1 rounded-full text-sm font-bold ${tierColors[sponsor.tier]} border uppercase tracking-wider neon-glow`}
                >
                  {sponsor.tier}
                </div>
              </CardHeader>
              <CardContent className="text-center space-y-4">
                <CardDescription className="text-foreground/80 leading-relaxed">{sponsor.description}</CardDescription>
                <Button
                  onClick={() => window.open(sponsor.website, "_blank")}
                  className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/80 font-bold gta-button mega-glow hover-lift"
                >
                  {"VISIT WEBSITE"}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="relative py-20">
        <div className="relative container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-6xl font-bold font-sans mb-6 flashy-text neon-text">{"BECOME A SPONSOR"}</h2>
          <p className="text-xl text-foreground/80 max-w-2xl mx-auto mb-8 leading-relaxed neon-glow">
            {
              "Join our elite network of sponsors and help shape the future of technology. Partner with us to reach the next generation of innovators."
            }
          </p>
          <Button
            size="lg"
            className="bg-accent text-accent-foreground hover:bg-accent/80 text-xl px-8 py-4 font-bold neon-glow gta-button hover-lift mega-glow"
          >
            {"PARTNER WITH US"}
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-12">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold font-sans mb-4 flashy-text neon-text">{"TECH CLUB"}</h3>
          <p className="text-muted-foreground mb-6 neon-glow">{"Innovating • Creating • Dominating"}</p>
          <div className="flex justify-center space-x-6">
            <Button
              variant="outline"
              size="sm"
              className="border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground bg-transparent gta-button mega-glow"
            >
              {"DISCORD"}
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="border-accent text-accent hover:bg-accent hover:text-accent-foreground bg-transparent gta-button mega-glow"
            >
              {"INSTAGRAM"}
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="border-chart-4 text-chart-4 hover:bg-chart-4 hover:text-background bg-transparent gta-button mega-glow"
            >
              {"LINKEDIN"}
            </Button>
          </div>
        </div>
      </footer>
    </div>
  )
}
