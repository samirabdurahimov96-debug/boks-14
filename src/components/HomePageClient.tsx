"use client";

import { useState } from "react";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { ServicesCatalog } from "@/components/ServicesCatalog";
import { ProcessTimeline } from "@/components/ProcessTimeline";
import { WorkshopSection } from "@/components/WorkshopSection";
import { BookingFeedbackForm } from "@/components/BookingFeedbackForm";
import { AiAssistantWidget } from "@/components/AiAssistantWidget";
import { Footer } from "@/components/Footer";
import { formatUzs } from "@/lib/format";
import type { CarClass, SiteContent } from "@/types/domain";

interface HomePageClientProps {
  content: SiteContent;
  liveApi?: boolean;
}

export function HomePageClient({
  content,
  liveApi = false,
}: HomePageClientProps) {
  const [carClass, setCarClass] = useState<CarClass>("sedan");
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

  const scrollToBooking = () => {
    const el = document.getElementById("booking");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleTransferToBooking = (summaryText: string, totalUzs: number) => {
    setBookingSummary(summaryText);
    setBookingTotalUzs(totalUzs);
    setTransferPulseKey((k) => k + 1);
    scrollToBooking();
  };

  const handleSelectPromo = (promoTitle: string, priceUzs: number) => {
    setBookingSummary(`${promoTitle} (${formatUzs(priceUzs)})`);
    setBookingTotalUzs(priceUzs);
    setTransferPulseKey((k) => k + 1);
    scrollToBooking();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#EFEFED] text-[#16181A]">
      <Header phoneWorkshop={content.contacts.phoneWorkshop} />

      <main className="flex-1">
        <HeroSection hero={content.hero} bays={content.bays} />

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
