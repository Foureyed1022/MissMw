"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft, ArrowRight, Quote, Heart, Users, Sparkles } from "lucide-react"
import PageHeader from "@/components/page-header"

export default function QueenPage() {
  return (
    <div className="flex flex-col w-full min-h-screen bg-white">
      <PageHeader
        title="Meet the Queen"
        description="Thandie Chisi - Miss Malawi 2025"
      />

      <div className="container mx-auto px-4 md:px-6 py-12 md:py-20">
        {/* Back Link */}
        <div className="mb-12">
          <Link href="/about" className="inline-flex items-center text-purple hover:underline group">
            <ArrowLeft className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1" />
            Back to About Us
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Image and Highlights */}
          <div className="lg:col-span-5 space-y-8">
            <div className="relative group">
              {/* Decorative Background */}
              <div className="absolute -inset-4 bg-purple/10 rounded-2xl blur-2xl group-hover:bg-purple/20 transition-all duration-700"></div>
              
              {/* Main Image */}
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border-2 border-purple/20">
                <Image
                  src="/queens/Thandie.jpeg"
                  alt="Thandie Chisi - Miss Malawi 2025"
                  width={800}
                  height={1200}
                  className="w-full h-auto object-cover transform transition-transform duration-1000 group-hover:scale-105"
                  priority
                />
                
                {/* Overlay Badge */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-8">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-3xl">♛</span>
                    <span className="text-white font-medium tracking-widest uppercase text-sm">Miss Malawi 2025</span>
                  </div>
                  <h2 className="text-3xl md:text-4xl font-playfair font-bold text-white leading-tight">Thandie Chisi</h2>
                </div>
              </div>
            </div>

            {/* Quick Stats/Impact Boxes */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-purple/5 p-6 rounded-xl border border-purple/10">
                <div className="bg-purple/20 w-10 h-10 rounded-lg flex items-center justify-center mb-4 text-purple">
                  <Users className="h-5 w-5" />
                </div>
                <div className="text-2xl font-bold text-gray-900">400+</div>
                <div className="text-sm text-gray-600">Women Empowered</div>
              </div>
              <div className="bg-emerald-50 p-6 rounded-xl border border-emerald-100">
                <div className="bg-emerald-100 w-10 h-10 rounded-lg flex items-center justify-center mb-4 text-emerald-800">
                  <Heart className="h-5 w-5" />
                </div>
                <div className="text-2xl font-bold text-gray-900">7 Districts</div>
                <div className="text-sm text-gray-600">SHIFT Campaign</div>
              </div>
            </div>
          </div>

          {/* Right Column: Profile Content */}
          <div className="lg:col-span-7 space-y-10 lg:pl-8">
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
              <h3 className="text-purple font-bold tracking-[0.2em] text-sm uppercase mb-3">Crowned in Purpose, Reigning in Service</h3>
              <p className="text-gray-500 font-medium tracking-wide mb-6">
                Sustainable Fashion | Women's Empowerment | Youth Development | Community Transformation
              </p>
              
              <div className="space-y-6 text-gray-700 leading-relaxed text-lg">
                <p>
                  A crown is only as powerful as the person who wears it, and in Thandie Chisi, Malawi has found a queen who wears hers with both grace and great purpose. As the reigning Miss Malawi 2025, Thandie is not simply a titleholder. She is a living embodiment of what this crown was always meant to represent: beauty paired with substance, visibility paired with responsibility, and ambition paired with a deeply rooted love for the people of this nation.
                </p>
                <p>
                  Long before she stepped onto the Miss Malawi stage, Thandie was already quietly transforming lives. She is the founder of the Sustainable Fashion and Women Empowerment Initiative (SFWE), a grassroots movement born out of her unwavering conviction that every woman deserves the tools to build a life of dignity and independence. Through SFWE, she has championed sustainable fashion not merely as creative expression but as a deliberate and strategic path toward economic freedom for adolescent girls and young women across Malawi.
                </p>
              </div>
            </div>

            {/* Quote Section */}
            <div className="relative py-8 px-10 bg-gray-50 rounded-2xl border-l-4 border-purple italic animate-in zoom-in duration-1000">
              <Quote className="absolute -top-4 -left-2 h-10 w-10 text-purple/20 rotate-180" />
              <p className="text-2xl md:text-3xl font-playfair text-gray-900 font-medium leading-normal italic">
                "Fashion is not just what you wear. It is what you believe about your own worth."
              </p>
              <Quote className="absolute -bottom-4 right-8 h-10 w-10 text-purple/20" />
            </div>

            <div className="space-y-6 text-gray-700 leading-relaxed text-lg animate-in fade-in duration-1000 delay-300">
              <p>
                What makes her work remarkable is how deeply people-centered it is. She does not design programmes from a distance or speak about communities she has never truly entered. She builds from within, walking alongside the women she serves and listening before she leads. Under her stewardship, SFWE has directly impacted the lives of over 400 girls and women across multiple communities, equipping them with practical skills, connecting them to resources, and opening real pathways to entrepreneurship so they can shape their own futures.
              </p>
              <p>
                In addition to her work with SFWE, Thandie serves as Creative Lead for the SHIFT Campaign in Malawi, where she works across seven districts to guide young people in naming the social issues that affect their communities most and then empowering them to design and lead the solutions themselves. In a world that too often speaks for young people rather than with them, Thandie insists on a different approach, one where youth are not the audience for change but its authors.
              </p>
              <p>
                These qualities, her compassion, her courage, her creative intelligence, and her commitment to participatory leadership, are precisely what distinguish her as a queen worthy of this title. She leads not by standing above her people but by standing among them, and that is the rarest kind of leadership there is.
              </p>
            </div>

            <div className="pt-8 border-t border-gray-100">
              <div className="flex flex-wrap gap-4">
                <Link href="/programs">
                  <Button className="bg-purple hover:bg-purple/90 text-white px-8 py-6 text-lg rounded-full shadow-xl group">
                    Our Programs
                    <Sparkles className="ml-2 h-5 w-5 transition-transform group-hover:rotate-12" />
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button variant="outline" className="border-purple text-purple hover:bg-purple/5 px-8 py-6 text-lg rounded-full">
                    Partner With Her
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Legacy Section Teaser */}
      <section className="bg-gray-50 py-20 mt-12">
        <div className="container mx-auto px-4 text-[#7C3AED]enter">
          <h2 className="font-playfair text-3xl md:text-4xl font-bold text-gray-900 mb-6">Explore Our Legacy</h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-10 text-lg">
            Thandie Chisi joins a long line of extraordinary women who have represented Malawi with excellence and grace.
          </p>
          <Link href="/timeline">
            <Button variant="ghost" className="text-purple hover:text-purple/80 text-lg hover:bg-transparent">
              View Pageant Timeline <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}
