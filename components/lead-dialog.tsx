"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"

interface Lead {
  id?: number
  name: string
  email: string
  phone: string
  service: string
  city: string
  message: string
  status: string
  priority: string
  createdAt: string
}

interface LeadDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  lead: Lead | null
  onSave: (lead: Partial<Lead>) => void
}

export function LeadDialog({ open, onOpenChange, lead, onSave }: LeadDialogProps) {
  const [status, setStatus] = useState("")
  const [priority, setPriority] = useState("")
  const [notes, setNotes] = useState("")

  useEffect(() => {
    if (lead) {
      setStatus(lead.status)
      setPriority(lead.priority)
      setNotes("")
    }
  }, [lead, open])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (lead) {
      onSave({
        ...lead,
        status,
        priority,
      })
    }
  }

  if (!lead) return null

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "High":
        return "bg-red-50 text-red-700 border-red-200"
      case "Medium":
        return "bg-orange-50 text-orange-700 border-orange-200"
      case "Low":
        return "bg-blue-50 text-blue-700 border-blue-200"
      default:
        return "bg-slate-50 text-slate-700 border-slate-200"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "New":
        return "bg-blue-50 text-blue-700 border-blue-200"
      case "In Progress":
        return "bg-yellow-50 text-yellow-700 border-yellow-200"
      case "Contacted":
        return "bg-purple-50 text-purple-700 border-purple-200"
      case "Completed":
        return "bg-green-50 text-green-700 border-green-200"
      case "Cancelled":
        return "bg-slate-50 text-slate-500 border-slate-200"
      default:
        return "bg-slate-50 text-slate-700 border-slate-200"
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold text-slate-900">Lead Details</DialogTitle>
          <DialogDescription className="text-slate-600">View and update lead information</DialogDescription>
        </DialogHeader>
        <div className="space-y-6">
          {/* Customer Info */}
          <div className="space-y-3 pb-4 border-b border-slate-200">
            <div>
              <h3 className="text-lg font-semibold text-slate-900">{lead.name}</h3>
              <p className="text-sm text-slate-500">{lead.createdAt}</p>
            </div>
            <div className="flex gap-2">
              <Badge variant="outline" className={getStatusColor(lead.status)}>
                {lead.status}
              </Badge>
              <Badge variant="outline" className={getPriorityColor(lead.priority)}>
                {lead.priority}
              </Badge>
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-slate-500">Email</p>
                <p className="text-slate-900">{lead.email}</p>
              </div>
              <div>
                <p className="text-slate-500">Phone</p>
                <p className="text-slate-900">{lead.phone}</p>
              </div>
              <div>
                <p className="text-slate-500">Service</p>
                <p className="text-slate-900">{lead.service}</p>
              </div>
              <div>
                <p className="text-slate-500">City</p>
                <p className="text-slate-900">{lead.city}</p>
              </div>
            </div>
            <div className="text-sm">
              <p className="text-slate-500 mb-1">Message</p>
              <p className="text-slate-900 bg-slate-50 p-3 rounded border border-slate-200">{lead.message}</p>
            </div>
          </div>

          {/* Update Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="status" className="text-slate-700">
                  Update Status
                </Label>
                <Select value={status} onValueChange={setStatus}>
                  <SelectTrigger className="border-slate-200">
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="New">New</SelectItem>
                    <SelectItem value="In Progress">In Progress</SelectItem>
                    <SelectItem value="Contacted">Contacted</SelectItem>
                    <SelectItem value="Completed">Completed</SelectItem>
                    <SelectItem value="Cancelled">Cancelled</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="priority" className="text-slate-700">
                  Update Priority
                </Label>
                <Select value={priority} onValueChange={setPriority}>
                  <SelectTrigger className="border-slate-200">
                    <SelectValue placeholder="Select priority" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="High">High</SelectItem>
                    <SelectItem value="Medium">Medium</SelectItem>
                    <SelectItem value="Low">Low</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="notes" className="text-slate-700">
                Add Notes
              </Label>
              <Textarea
                id="notes"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Add internal notes about this lead..."
                className="border-slate-200 min-h-[100px]"
              />
            </div>
            <div className="flex justify-end gap-3 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
                className="border-slate-200 text-slate-700 hover:bg-slate-50 bg-transparent"
              >
                Close
              </Button>
              <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white">
                Update Lead
              </Button>
            </div>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  )
}
