import { Metadata } from "next"
// import { Header } from "@/components/header"
// import { Footer } from "@/components/footer"
// import { ContactHero } from "@/components/contact/contact-hero"
import { BlogHero } from "@/components/blog/blog-hero"
import BlogGrid from "@/components/blog/blog-grid"

export const metadata: Metadata = {
  title: "Blog | Exista Digital",
  description: "Explore our latest insights, strategies, and stories on digital growth and marketing.",
}

export default function BlogPage() {
  return (
    <>
      {/* <Header /> */}
      <main>
        {/* <ContactHero /> */}
        <BlogHero/>
        <BlogGrid/>
        
      </main>
      {/* <Footer /> */}
    </>
  )
}
