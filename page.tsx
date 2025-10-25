"use client"

import { useEffect } from "react"
import Header from "@/components/header"
import Hero from "@/components/hero"
import CareGuides from "@/components/care-guides"
import NutritionSection from "@/components/nutrition-section"
import HealthSection from "@/components/health-section"
import Footer from "@/components/footer"
import ChatbotWidget from "@/components/chatbot-widget"

export default function Home() {
  useEffect(() => {
    // Load Botpress chatbot script
    const script = document.createElement("script")
    script.src =
      "https://cdn.botpress.cloud/webchat/v3.3/shareable.html?configUrl=https://files.bpcontent.cloud/2025/10/24/06/20251024062904-B3EUESXI.json"
    script.async = true
    document.body.appendChild(script)
  }, [])

  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <CareGuides />
      <NutritionSection />
      <HealthSection />
      <Footer />
      <ChatbotWidget />
    </main>
  )
}
