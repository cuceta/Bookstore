"use client";

import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
// import FeaturedBook1 from "../../public/featuredBook1.jpeg"

export function HeroSection() {
  return (
    <section className="bg-gradient-to-r from-amber-50 to-orange-50 py-20">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Discover Your Next
                <span className="text-amber-600 block">Great Read</span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                Explore thousands of books across all genres. From bestselling novels to rare finds, your perfect book
                is waiting to be discovered.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-amber-600 hover:bg-amber-700">
                Browse Books
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline">
                View Bestsellers
              </Button>
            </div>

            <div className="flex items-center space-x-8 text-sm text-gray-600">
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">50K+</div>
                <div>Books Available</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">25K+</div>
                <div>Happy Readers</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">4.8★</div>
                <div>Average Rating</div>
              </div>
            </div>
          </div>
 
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <img
                src="/featuredBook1.jpeg"
                alt="Featured Book 1"
                className="rounded-lg shadow-lg transform rotate-3 hover:rotate-0 transition-transform duration-300"
              />
              <img
                src="/featuredBook2.jpg"
                alt="Featured Book 2"
                className="rounded-lg shadow-lg transform -rotate-3 hover:rotate-0 transition-transform duration-300 mt-8"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
