import { Header } from "./components/header"
import { HeroSection } from "./components/hero-section"
import { CategoriesSection } from "./components/categories-section"
import { FeaturedBooks } from "./components/featured-books"
import { CategoryBooks } from "./components/category-books"
import { Footer } from "./components/footer"

export default function BookstoreWebsite() {
    return (
        <div className="min-h-screen bg-white">
            <Header />
            <main>
                <HeroSection />
                <FeaturedBooks />
                <CategoriesSection />
                <CategoryBooks category="fiction" title="Popular Fiction" />
                <CategoryBooks category="science" title="Science & Technology" />
            </main>
            <Footer />
        </div>
    )
}
