"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

const categories = [
  { name: "Fiction", count: "12,450", image: "/fiction.jpeg", color: "bg-blue-100" },
  { name: "Mystery", count: "3,200", image: "/mystery.jpg", color: "bg-purple-100" },
  { name: "Romance", count: "8,900", image: "/romance.jpg", color: "bg-pink-100" },
  { name: "Sci-Fi", count: "4,100", image: "scifi.jpg", color: "bg-green-100" },
  { name: "Biography", count: "2,800", image: "biography.jpg", color: "bg-yellow-100" },
  { name: "History", count: "5,600", image: "history.jpg", color: "bg-red-100" },
  { name: "Self-Help", count: "3,400", image: "selfhelp.jpeg", color: "bg-indigo-100" },
  { name: "Children", count: "6,700", image: "children.jpeg", color: "bg-orange-100" },
]

export function CategoriesSection() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Browse by Category</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">Find your favorite genres and discover new ones</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {categories.map((category) => (
            <Card
              key={category.name}
              className="group hover:shadow-lg transition-all duration-300 cursor-pointer"
              onClick={() => (window.location.href = `/categories/${encodeURIComponent(category.name.toLowerCase())}`)}
            >
              <CardContent className="p-6 text-center">
                <div
                  className={`w-16 h-16 ${category.color} rounded-full mx-auto mb-4 flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                >
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-8 h-8 object-cover rounded"
                  />
                </div>
                <h3 className="font-semibold text-lg mb-1 group-hover:text-amber-600 transition-colors">
                  {category.name}
                </h3>
                <p className="text-gray-600 text-sm">{category.count} books</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="outline" size="lg" onClick={() => (window.location.href = "/categories")}>
            View All Categories
          </Button>
        </div>
      </div>
    </section>
  )
}
