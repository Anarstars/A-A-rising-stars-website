import { Card, CardContent } from "@/components/ui/card"; import { Button } from "@/components/ui/button"; import { Star } from "lucide-react"; import { motion } from "framer-motion";

export default function AARisingStarsWebsite() { return ( <div className="min-h-screen bg-white text-slate-800"> {/* Hero Section */} <section className="bg-gradient-to-r from-slate-900 to-blue-900 text-white py-20 px-6"> <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="max-w-6xl mx-auto text-center"> <div className="flex justify-center mb-6"> <Star className="h-14 w-14 text-yellow-400" /> </div> <h1 className="text-4xl md:text-5xl font-bold mb-6">A & A Rising Stars</h1> <p className="text-lg md:text-xl max-w-3xl mx-auto mb-8"> Inspiring, empowering, and uplifting youth ages 5–18 through mentorship, education, leadership development, and community-based programs. </p> <div className="flex justify-center gap-4"> <Button className="bg-yellow-400 text-slate-900 font-semibold">Get Involved</Button> <Button variant="outline" className="border-white text-white">Partner With Us</Button> </div> </motion.div> </section>

{/* Mission & Vision */}
  <section className="py-16 px-6 max-w-6xl mx-auto grid md:grid-cols-2 gap-8">
    <Card>
      <CardContent className="p-6">
        <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
        <p>
          A & A Rising Stars exists to provide safe, inclusive, and empowering community-based programs that support academic success, leadership growth, emotional wellness, and positive life skills for youth.
        </p>
      </CardContent>
    </Card>
    <Card>
      <CardContent className="p-6">
        <h2 className="text-2xl font-bold mb-4">Our Vision</h2>
        <p>
          We envision thriving communities where every child recognizes their potential, builds confidence, and rises as a leader prepared for lifelong success.
        </p>
      </CardContent>
    </Card>
  </section>

  {/* Programs */}
  <section className="bg-slate-50 py-16 px-6">
    <div className="max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold text-center mb-12">Our Programs</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {["Youth Mentorship", "Academic Enrichment", "Leadership & Life Skills"].map((program) => (
          <Card key={program} className="hover:shadow-lg transition">
            <CardContent className="p-6">
              <h3 className="text-xl font-semibold mb-3">{program}</h3>
              <p>
                Community-based programming designed to support growth, confidence, and positive development through structured activities and caring mentors.
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  </section>

  {/* Get Involved */}
  <section className="py-16 px-6 max-w-6xl mx-auto text-center">
    <h2 className="text-3xl font-bold mb-6">Get Involved</h2>
    <p className="max-w-3xl mx-auto mb-8">
      Whether you’re a parent, volunteer, donor, or community partner, there’s a place for you at A & A Rising Stars.
    </p>
    <div className="flex justify-center gap-4">
      <Button className="bg-blue-900">Volunteer</Button>
      <Button className="bg-yellow-400 text-slate-900">Donate</Button>
    </div>
  </section>

  {/* Footer */}
  <footer className="bg-slate-900 text-white py-10 px-6">
    <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
      <div>
        <h3 className="font-bold mb-2">A & A Rising Stars</h3>
        <p>Charlotte, North Carolina</p>
        <p>501(c)(3) Nonprofit Organization</p>
      </div>
      <div>
        <h3 className="font-bold mb-2">Contact</h3>
        <p>Email: info@aarisingstars.org</p>
        <p>Phone: (XXX) XXX‑XXXX</p>
      </div>
      <div>
        <h3 className="font-bold mb-2">Follow Us</h3>
        <p>Instagram • Facebook • Community Events</p>
      </div>
    </div>
    <p className="text-center text-sm mt-8">© {new Date().getFullYear()} A & A Rising Stars. All rights reserved.</p>
  </footer>

  {/* Donation Section */}
  <section className="bg-yellow-50 py-16 px-6 text-center">
    <h2 className="text-3xl font-bold mb-4">Support Our Mission</h2>
    <p className="max-w-2xl mx-auto mb-6">Your donation helps provide mentorship, academic support, and leadership programs for youth across our community.</p>
    <Button className="bg-yellow-400 text-slate-900 font-semibold">Donate Now</Button>
  </section>

  {/* Volunteer Section */}
  <section className="py-16 px-6 max-w-6xl mx-auto">
    <h2 className="text-3xl font-bold mb-4 text-center">Volunteer With Us</h2>
    <p className="text-center max-w-3xl mx-auto">We welcome caring adults, mentors, educators, and community members who want to make a positive impact.</p>
  </section>

  {/* Enrollment Section */}
  <section className="bg-slate-50 py-16 px-6">
    <h2 className="text-3xl font-bold mb-4 text-center">Youth Enrollment</h2>
    <p className="text-center max-w-3xl mx-auto">Parents and guardians can enroll youth ages 5–18 in our programs. Consent forms and safety policies are provided upon registration.</p>
  </section>

  {/* CMS Partnership Section */}
  <section className="py-16 px-6 max-w-6xl mx-auto">
    <h2 className="text-3xl font-bold mb-4 text-center">School & Community Partnerships</h2>
    <p className="text-center max-w-3xl mx-auto">A & A Rising Stars partners with Charlotte-Mecklenburg Schools and community organizations to deliver high-quality, youth-centered programming.</p>
  </section>

  {/* Transparency */}
  <section className="bg-white py-16 px-6 max-w-6xl mx-auto">
    <h2 className="text-3xl font-bold mb-4 text-center">Transparency & Governance</h2>
    <p className="text-center max-w-3xl mx-auto">We are committed to accountability, ethical governance, and responsible stewardship of resources.</p>
  </section>
</div>

); }
