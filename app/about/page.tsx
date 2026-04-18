"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import PageHeader from "@/components/page-header"
import TeamMember from "@/components/team-member"
import ParallaxSection from "@/components/parallax-section"
import ParallaxText from "@/components/parallax-text"
import SponsorCarousel from "@/components/sponsor-carousel"
import sponsorData from "@/data/sponsors.json"
import Link from "next/link"

type TeamMemberData = {
  id: number
  name: string
  role: string
  photo: string
  bio: string
  department: string
  hierarchy: number
}

type Sponsor = {
  id: number
  name: string
  logo: string
  website: string
  tier?: string
}

export default function AboutPage() {
  const [team, setTeam] = useState<TeamMemberData[]>([])
  const [partners, setPartners] = useState<Sponsor[]>([])

  useEffect(() => {
    const fetchTeam = async () => {
      const res = await fetch("/api/team")
      const data = await res.json()
      setTeam(data)
    }
    fetchTeam()
    setPartners(sponsorData.partners)
  }, [])

  return (
    <div className="flex flex-col w-full">
      <PageHeader
        title="About Us"
        description="Learn about our mission, vision, and the team behind Miss Malawi."
      />

      {/* Mission & Vision */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <ParallaxText speed={0.2}>
                <h2 className="font-playfair text-[#7C3AED]xl md:text-4xl font-bold text-emerald-800 mb-6">Our Mission</h2>
                <p className="text-gray-700 mb-6 text-lg">
                  We enter 2026 with clear eyes about where we are and a bold vision for where we are going. Last year demonstrated that this organisation can generate significant revenue MWK 200 million and above. But revenue alone is not enough. In 2026, we are building the foundations that will sustain, grow, and protect Miss Malawi for the next 50 years..
                </p>

                <h2 className="font-playfair text-[#7C3AED]xl md:text-4xl font-bold text-emerald-800 mb-6 mt-12">Our Vision</h2>
                <p className="text-gray-700 text-lg">
                  Miss Malawi has been a part of this nation’s soul for over 50 years. At its best, it has been a source of national pride, a platform for extraordinary young women, and a commercially vibrant institution that commands respect from corporations, government, and the public alike..
                </p>
              </ParallaxText>
            </div>

            <div className="relative h-[500px] rounded-lg overflow-hidden shadow-xl">
              <Image
                src="/Misi.png"
                alt="Miss Malawi contestants"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* History */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <ParallaxText className="text-center mb-12">
            <h2 className="font-playfair text-[#7C3AED]xl md:text-4xl font-bold text-emerald-800 mb-4">Our History</h2>
            <div className="w-24 h-1 bg-purple mx-auto"></div>
          </ParallaxText>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              <div className="bg-white p-8 rounded-lg shadow-sm">
                <h3 className="text-xl font-bold mb-3 text-purple">The Beginning (1998)</h3>
                <p className="text-gray-700">
                  Miss Malawi was established in 1998 as a platform for young Malawian women to showcase their beauty,
                  intelligence, and professional talents, while advocating for social causes. Since its founding, it has
                  been an integral part of Malawian culture.
                </p>
              </div>

              <div className="bg-white p-8 rounded-lg shadow-sm">
                <h3 className="text-xl font-bold mb-3 text-purple">Evolution (1970s-2000s)</h3>
                <p className="text-gray-700">
                  Throughout the decades, the pageant evolved from a simple beauty contest to a comprehensive program
                  focused on intelligence, talent, and advocacy. During this period, Miss Malawi began participating in
                  international pageants, including Miss World, bringing global recognition to Malawian beauty and
                  culture.
                </p>
              </div>

              <div className="bg-white p-8 rounded-lg shadow-sm">
                <h3 className="text-xl font-bold mb-3 text-purple">Growth (2010s)</h3>
                <p className="text-gray-700">
                  In 2010, the Miss Malawi Organization had grown to oversee the pageant and expand its
                  impact through various community programs and initiatives. This marked a significant shift toward
                  using the platform for social change and development.
                </p>
              </div>

              <div className="bg-white p-8 rounded-lg shadow-sm">
                <h3 className="text-xl font-bold mb-3 text-purple">Present Day</h3>
                <p className="text-gray-700">
                  Today, the Miss Malawi Organization stands as a premier organization for female empowerment in the
                  country. Beyond the annual pageant, we run educational programs, health initiatives, and cultural
                  preservation projects that impact thousands of lives across Malawi.
                </p>
              </div>
            </div>

            <div className="text-center mt-12">
              <Button className="bg-emerald-800 hover:bg-emerald-700">
                <Link href="/timeline" className="flex items-center">
                  Explore Our Legacy <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Parallax Quote Section */}
      <ParallaxSection
        imageUrl="/nyauziyambo.png"
        height="400px"
        overlayColor="bg-emerald-900/70"
      >
        <div className="max-w-3xl mx-auto">
          <p className="text-2xl md:text-3xl font-playfair italic">
            "Beauty with a purpose is about using your platform to create positive change in society."
          </p>
          <p className="mt-4 text-white font-medium">Miss Malawi Organization</p>
        </div>
      </ParallaxSection>

      {/* Reigning Queen Section */}
      <section id="queen" className="py-20 bg-gray-50 overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative group">
              <div className="absolute -inset-4 bg-purple/10 rounded-full blur-3xl group-hover:bg-purple/20 transition-colors duration-500"></div>
              <div className="relative h-[600px] rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
                <Image
                  src="/queens/Thandie.jpeg"
                  alt="Thandie Chisi - Miss Malawi 2025"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-8">
                  <h3 className="text-3xl font-playfair font-bold text-white">Thandie Chisi</h3>
                  <p className="text-purple-200 font-medium tracking-wide">Miss Malawi 2025</p>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <div>
                <div className="inline-block bg-purple/10 text-purple px-4 py-1 rounded-full text-sm font-semibold mb-4">
                  The Reigning Queen
                </div>
                <h2 className="font-playfair text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
                  Empowering Malawi Through <span className="text-purple">Vision & Advocacy</span>
                </h2>
                <p className="text-gray-700 text-lg mt-6 leading-relaxed">
                  As the reigning Miss Malawi, Thandie Chisi is more than a titleholder. She is a sustainable fashion advocate and entrepreneur dedicated to creating social and economic transformation for Malawian women.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 bg-purple/10 rounded-lg flex items-center justify-center mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-purple"><path d="M6 3h12l4 6-10 12L2 9z"/><path d="M11 3v4.5M11 21v-4.5M3 11l2 2M21 11l-2 2"/></svg>
                  </div>
                  <h4 className="font-bold text-gray-900">SFWE Initiative</h4>
                  <p className="text-sm text-gray-600 mt-2">Sustainable Fashion and Women Empowerment driving socio-economic change.</p>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-800"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
                  </div>
                  <h4 className="font-bold text-gray-900">Keep a Girl in School</h4>
                  <p className="text-sm text-gray-600 mt-2">Addressing menstrual poverty and promoting girls' education across Malawi.</p>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-800"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>
                  </div>
                  <h4 className="font-bold text-gray-900">Empower Her Now</h4>
                  <p className="text-sm text-gray-600 mt-2">Providing vocational skills and tailoring kits to vulnerable women.</p>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-amber-800"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>
                  </div>
                  <h4 className="font-bold text-gray-900">Clean Energy</h4>
                  <p className="text-sm text-gray-600 mt-2">Championing environmental conservation and sustainable energy solutions.</p>
                </div>
              </div>

              <div className="pt-4">
                <Link href="/about/queen">
                  <Button className="bg-purple hover:bg-purple/90 text-white px-8 py-6 text-lg rounded-full shadow-lg group">
                    Learn More About Her Impact
                    <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <ParallaxText className="text-center mb-12">
            <h2 className="font-playfair text-[#7C3AED]xl md:text-4xl font-bold text-emerald-800 mb-4">Meet Our Team</h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              The dedicated individuals who work tirelessly to uphold our mission and create opportunities for young
              Malawian women.
            </p>
            <div className="w-24 h-1 bg-purple mx-auto mt-4"></div>
          </ParallaxText>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.sort((a, b) => a.hierarchy - b.hierarchy).map((member) => (
              <TeamMember
                key={member.id}
                image={member.photo}
                name={member.name}
                position={member.role}
              />
            ))}
            {team.length === 0 && (
              <div className="col-span-full text-[#7C3AED]enter py-12 text-gray-500">
                Loading team members...
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <ParallaxText className="text-center mb-12">
            <h2 className="font-playfair text-[#7C3AED]xl md:text-4xl font-bold text-emerald-800 mb-4">Our Partners</h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              We collaborate with organizations that share our vision for empowering Malawian women and promoting
              national development.
            </p>
            <div className="w-24 h-1 bg-purple mx-auto mt-4"></div>
          </ParallaxText>

          <SponsorCarousel
            sponsors={partners}
            height="h-32"
            logoWidth={120}
            logoHeight={60}
          />
        </div>
      </section>
    </div>
  )
}

