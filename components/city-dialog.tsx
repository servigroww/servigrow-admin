"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface City {
  id?: number
  name: string
  state: string
  slug: string
  status: string
  priority: string
}

interface CityDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  city: City | null
  onSave: (city: City) => void
}

export function CityDialog({ open, onOpenChange, city, onSave }: CityDialogProps) {
  const [formData, setFormData] = useState<City>({
    name: "",
    state: "",
    slug: "",
    status: "Active",
    priority: "Medium",
  })

  useEffect(() => {
    if (city) {
      setFormData(city)
    } else {
      setFormData({
        name: "",
        state: "",
        slug: "",
        status: "Active",
        priority: "Medium",
      })
    }
  }, [city, open])

  const handleNameChange = (name: string) => {
    setFormData({
      ...formData,
      name,
      slug: name.toLowerCase().replace(/\s+/g, "-"),
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave(formData)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold text-slate-900">
            {city ? "Edit City" : "Add New City"}
          </DialogTitle>
          <DialogDescription className="text-slate-600">
            {city ? "Update city information below" : "Fill in the city details below"}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-slate-700">
              City Name
            </Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => handleNameChange(e.target.value)}
              placeholder="Enter city name"
              required
              className="border-slate-200"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="state" className="text-slate-700">
              State
            </Label>
            <Input
              id="state"
              value={formData.state}
              onChange={(e) => setFormData({ ...formData, state: e.target.value })}
              placeholder="Enter state name"
              required
              className="border-slate-200"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="slug" className="text-slate-700">
              Slug
            </Label>
            <Input
              id="slug"
              value={formData.slug}
              onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
              placeholder="city-slug"
              required
              className="border-slate-200"
            />
            <p className="text-xs text-slate-500">URL-friendly version of the city name</p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="status" className="text-slate-700">
                Status
              </Label>
              <Select value={formData.status} onValueChange={(value) => setFormData({ ...formData, status: value })}>
                <SelectTrigger className="border-slate-200">
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Active">Active</SelectItem>
                  <SelectItem value="Inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="priority" className="text-slate-700">
                Priority
              </Label>
              <Select
                value={formData.priority}
                onValueChange={(value) => setFormData({ ...formData, priority: value })}
              >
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
          <div className="flex justify-end gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="border-slate-200 text-slate-700 hover:bg-slate-50 bg-transparent"
            >
              Cancel
            </Button>
            <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white">
              {city ? "Update City" : "Add City"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
