"use client";

import { useState } from "react";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { WorkshopMarquee } from "@/components/WorkshopMarquee";
import { CarModelsSection } from "@/components/CarModelsSection";
import { ServicesCatalog } from "@/components/ServicesCatalog";
import { ProcessTimeline } from "@/components/ProcessTimeline";
import { WorkshopSection } from "@/components/WorkshopSection";
import { BookingFeedbackForm } from "@/components/BookingFeedbackForm";
import { AiAssistantWidget } from "@/components/AiAssistantWidget";
import { Footer } from "@/components/Footer";
import { formatUzs } from "@/lib/format";
import type { CarClass, CarModelCard, SiteContent } from "@/types/domain";

interface HomePageClientProps {
  content: SiteContent;
  liveApi?: boolean;
}

export function HomePageClient({
  content,
  liveApi = false,
}: HomePageClientProps) {
  const [carClass, setCarClass] = useState<CarClass>("sedan");
  const [selectedModelId, setSelectedModelId] = useState<string | null>(null);
  const [prefilledCarModel, setPrefilledCarModel] = useState("");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [bookingSummary, setBookingSummary] = useState("");
  const [bookingTotalUzs, setBookingTotalUzs] = useState(0);
  const [transferPulseKey, setTransferPulseKey] = useState(0);

  const handleToggleService = (serviceId: string) => {
    setSelectedIds((prev) =>
      prev.includes(serviceId)
        ? prev.filter((id) => id !== serviceId)
        : [...prev, serviceId]
    );
  };

  const scrollToElement = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleSelectModel = (card: CarModelCard) => {
    setSelectedModelId(card.id);
    setCarClass(card.carClass);
    setPrefilledCarModel(card.model);
    setTransferPulseKey((k) => k + 1);
    scrollToElement("services");
  };

  const handleTransferToBooking = (summaryText: string, totalUzs: number) => {
    setBookingSummary(summaryText);
    setBookingTotalUzs(totalUzs);
    setTransferPulseKey((k) => k + 1);
    scrollToElement("booking");
  };

  const handleSelectPromo = (promoTitle: string, priceUzs: number) => {
    setBookingSummary(`${promoTitle} (${formatUzs(priceUzs)})`);
    setBookingTotalUzs(priceUzs);
    setTransferPulseKey((k) => k + 1);
    scrollToElement("booking");
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#EFEFED] text-[#16181A]">
      <Header phoneWorkshop={content.contacts.phoneWorkshop} />

      <main className="flex-1">
        <HeroSection hero={content.hero} bays={content.bays} />

        <WorkshopMarquee />

        <CarModelsSection
          models={content.carModels}
          selectedModelId={selectedModelId}
          onSelectModel={handleSelectModel}
        />

        <ServicesCatalog
          categories={content.categories}
          carClass={carClass}
          onCarClassChange={setCarClass}
          selectedIds={selectedIds}
          onToggleService={handleToggleService}
          onClearSelected={() => setSelectedIds([])}
          onTransferToBooking={handleTransferToBooking}
        />

        <ProcessTimeline />

        <WorkshopSection
          guarantees={content.guarantees}
          promos={content.promos}
          onSelectPromo={handleSelectPromo}
        />

        <BookingFeedbackForm
          contacts={content.contacts}
          carClass={carClass}
          onCarClassChange={setCarClass}
          prefilledCarModel={prefilledCarModel}
          prefilledSummary={bookingSummary}
          prefilledTotalUzs={bookingTotalUzs}
          transferPulseKey={transferPulseKey}
          liveApi={liveApi}
        />
      </main>

      <Footer contacts={content.contacts} />

      <AiAssistantWidget
        aiConfig={content.aiConfig}
        categories={content.categories}
        liveApi={liveApi}
      />
    </div>
  );
}
