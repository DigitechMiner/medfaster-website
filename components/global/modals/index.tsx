"use client";

import { GetStartedModal } from "./get-started-modal";
import { RequestDemoModal } from "./request-demo-modal";
import { InvestorModal, type CurrentRound } from "./investor-modal";
import type { PopupsContent } from "@/content/pages/popups";

// Site-wide modals, opened from anywhere via useModalStore().openModal(...)
// Text comes from the admin panel (Pages → Pop-ups)
export function GlobalModals({ content, currentRound, investorsPath }: { content: PopupsContent; currentRound: CurrentRound; investorsPath: string }) {
  return (
    <>
      <GetStartedModal content={content} />
      <RequestDemoModal content={content.requestDemo} />
      <InvestorModal content={content.seriesA} round={currentRound} investorsPath={investorsPath} />
    </>
  );
}
