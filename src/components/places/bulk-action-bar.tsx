"use client"

import { toast } from "sonner"
import { motion, AnimatePresence } from "framer-motion"
import { CheckCircle2, XCircle, ListPlus, MapPin, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog"
import { useState } from "react"

interface BulkActionBarProps {
  selectedCount: number
  onVerify: () => void
  onReject: () => void
  onAddToList: (listId: string) => void
  onAddToTrip: (tripId: string) => void
  onDelete: () => void
  lists: { id: string; name: string }[]
  trips: { id: string; name: string }[]
}

export function BulkActionBar({
  selectedCount,
  onVerify,
  onReject,
  onAddToList,
  onAddToTrip,
  onDelete,
  lists,
  trips,
}: BulkActionBarProps) {
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false)

  return (
    <>
      <AnimatePresence>
        {selectedCount > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-0 bottom-6 z-50 mx-auto flex w-fit items-center gap-2 rounded-2xl border border-white/20 bg-white/80 px-5 py-3 shadow-lg ring-1 ring-black/5 backdrop-blur-xl"
          >
            <span className="mr-2 text-sm font-medium text-gray-700">
              {selectedCount} selected
            </span>

            <Button variant="outline" size="sm" onClick={async () => {
              await onVerify()
              toast.success(`Verified ${selectedCount} place${selectedCount !== 1 ? "s" : ""}`)
            }} aria-label="Verify selected">
              <CheckCircle2 className="h-4 w-4 text-green-600" aria-hidden="true" />
              Verify
            </Button>

            <Button variant="outline" size="sm" onClick={async () => {
              await onReject()
              toast.success(`Rejected ${selectedCount} place${selectedCount !== 1 ? "s" : ""}`)
            }} aria-label="Reject selected">
              <XCircle className="h-4 w-4 text-red-500" aria-hidden="true" />
              Reject
            </Button>

            {lists.length > 0 && (
              <DropdownMenu>
                <DropdownMenuTrigger
                  render={
                    <Button variant="outline" size="sm" aria-label="Add selected to list" />
                  }
                >
                  <ListPlus className="h-4 w-4" aria-hidden="true" />
                  Add to List
                </DropdownMenuTrigger>
                <DropdownMenuContent align="center" side="top" sideOffset={8}>
                  {lists.map((list) => (
                    <DropdownMenuItem key={list.id} onClick={() => onAddToList(list.id)}>
                      {list.name}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            )}

            {trips.length > 0 && (
              <DropdownMenu>
                <DropdownMenuTrigger
                  render={
                    <Button variant="outline" size="sm" aria-label="Add selected to trip" />
                  }
                >
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  Add to Trip
                </DropdownMenuTrigger>
                <DropdownMenuContent align="center" side="top" sideOffset={8}>
                  {trips.map((trip) => (
                    <DropdownMenuItem key={trip.id} onClick={() => onAddToTrip(trip.id)}>
                      {trip.name}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            )}

            <Button
              variant="destructive"
              size="sm"
              onClick={() => setDeleteConfirmOpen(true)}
              aria-label="Delete selected"
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" />
              Delete
            </Button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Delete confirmation dialog */}
      <Dialog open={deleteConfirmOpen} onOpenChange={setDeleteConfirmOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete {selectedCount} place{selectedCount !== 1 ? "s" : ""}?</DialogTitle>
            <DialogDescription>
              This action cannot be undone. The selected places will be permanently removed.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteConfirmOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={async () => {
                await onDelete()
                toast.success(`Deleted ${selectedCount} place${selectedCount !== 1 ? "s" : ""}`)
                setDeleteConfirmOpen(false)
              }}
            >
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
