"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Input } from "@/components/ui/input"
import { X } from "lucide-react"

export interface SearchFilters {
  category?: string
  minPrice?: number
  maxPrice?: number
  minRating?: number
  publishedAfter?: string
  publishedBefore?: string
}

interface SearchFiltersProps {
  filters: SearchFilters
  onFiltersChange: (filters: SearchFilters) => void
  onClearFilters: () => void
}

const categories = [
  { value: "all", label: "All Categories" },
  { value: "fiction", label: "Fiction" },
  { value: "mystery", label: "Mystery & Thriller" },
  { value: "romance", label: "Romance" },
  { value: "science fiction", label: "Science Fiction" },
  { value: "fantasy", label: "Fantasy" },
  { value: "biography", label: "Biography" },
  { value: "history", label: "History" },
  { value: "science", label: "Science" },
  { value: "business", label: "Business" },
  { value: "self-help", label: "Self Help" },
  { value: "health", label: "Health & Fitness" },
  { value: "cooking", label: "Cooking" },
  { value: "travel", label: "Travel" },
  { value: "children", label: "Children's Books" },
]

export function SearchFilters({ filters, onFiltersChange, onClearFilters }: SearchFiltersProps) {
  const updateFilter = (key: keyof SearchFilters, value: unknown) => {
    onFiltersChange({ ...filters, [key]: value })
  }

  const hasActiveFilters = Object.values(filters).some(
    (value) => value !== undefined && value !== "" && value !== "all",
  )

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Filters</h3>
        {hasActiveFilters && (
          <Button variant="ghost" size="sm" onClick={onClearFilters}>
            <X className="h-4 w-4 mr-1" />
            Clear All
          </Button>
        )}
      </div>

      {/* Category Filter */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm">Category</CardTitle>
        </CardHeader>
        <CardContent>
          <Select value={filters.category || "all"} onValueChange={(value) => updateFilter("category", value)}>
            <SelectTrigger>
              <SelectValue placeholder="Select category" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((category) => (
                <SelectItem key={category.value} value={category.value}>
                  {category.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {/* Price Range Filter */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm">Price Range</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-2">
            <div>
              <Label htmlFor="minPrice" className="text-xs">
                Min Price
              </Label>
              <Input
                id="minPrice"
                type="number"
                placeholder="$0"
                value={filters.minPrice || ""}
                onChange={(e) => updateFilter("minPrice", e.target.value ? Number(e.target.value) : undefined)}
              />
            </div>
            <div>
              <Label htmlFor="maxPrice" className="text-xs">
                Max Price
              </Label>
              <Input
                id="maxPrice"
                type="number"
                placeholder="$100"
                value={filters.maxPrice || ""}
                onChange={(e) => updateFilter("maxPrice", e.target.value ? Number(e.target.value) : undefined)}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Rating Filter */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm">Minimum Rating</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <Slider
              value={[filters.minRating || 0]}
              onValueChange={(value) => updateFilter("minRating", value[0] || undefined)}
              max={5}
              min={0}
              step={0.5}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-gray-500">
              <span>Any</span>
              <span>{filters.minRating || 0}+ stars</span>
              <span>5 stars</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Publication Date Filter */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm">Publication Date</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="publishedAfter" className="text-xs">
              Published After
            </Label>
            <Input
              id="publishedAfter"
              type="date"
              value={filters.publishedAfter || ""}
              onChange={(e) => updateFilter("publishedAfter", e.target.value || undefined)}
            />
          </div>
          <div>
            <Label htmlFor="publishedBefore" className="text-xs">
              Published Before
            </Label>
            <Input
              id="publishedBefore"
              type="date"
              value={filters.publishedBefore || ""}
              onChange={(e) => updateFilter("publishedBefore", e.target.value || undefined)}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

// Export the component as default as well for flexibility
export default SearchFilters
