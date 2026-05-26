"use client"

import type { ReactNode } from "react"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { ShareLinkPanel } from "@/components/sharing/share-link-panel"
import { InviteForm } from "@/components/sharing/invite-form"
import { CollaboratorList } from "@/components/sharing/collaborator-list"
import { ExportPanel } from "@/components/export/export-panel"
import { PdfPreview } from "@/components/export/pdf-preview"
import { CalendarPreview } from "@/components/export/calendar-preview"
import type { Trip } from "@/types"

interface ShareSheetProps {
  trip: Trip
  tripId: string
  children: ReactNode
}

export function ShareSheet({ trip, tripId, children }: ShareSheetProps) {
  return (
    <Sheet>
      {children}
      <SheetContent
        side="right"
        className="w-full overflow-y-auto data-[side=right]:sm:max-w-lg"
      >
        <SheetHeader>
          <SheetTitle>{trip.name}</SheetTitle>
          <SheetDescription>Sharing & Collaboration</SheetDescription>
        </SheetHeader>
        <div className="px-4 pb-6">
          <Tabs defaultValue="share">
            <TabsList>
              <TabsTrigger value="share">Share</TabsTrigger>
              <TabsTrigger value="collaborators">Collaborators</TabsTrigger>
              <TabsTrigger value="export">Export</TabsTrigger>
            </TabsList>

            <TabsContent value="share" className="mt-4">
              <ShareLinkPanel tripId={tripId} />
            </TabsContent>

            <TabsContent value="collaborators" className="mt-4 space-y-6">
              <InviteForm tripId={tripId} />
              <div>
                <h3 className="mb-2 text-sm font-semibold text-gray-700">
                  Team Members
                </h3>
                <CollaboratorList tripId={tripId} />
              </div>
            </TabsContent>

            <TabsContent value="export" className="mt-4 space-y-6">
              <ExportPanel tripId={tripId} tripName={trip.name} />
              <div>
                <h3 className="mb-2 text-sm font-semibold text-gray-700">
                  PDF Preview
                </h3>
                <PdfPreview trip={trip} />
              </div>
              <div>
                <h3 className="mb-2 text-sm font-semibold text-gray-700">
                  Calendar Preview
                </h3>
                <CalendarPreview trip={trip} />
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </SheetContent>
    </Sheet>
  )
}
