import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer.jsx";
import Hero from "../components/sections/Hero";
import ProblemOverview from "../components/sections/ProblemOverview";
import ApproachModel from "../components/sections/ApproachModel";
import Industries from "../components/sections/Industries";
import CaseStudy from "../components/sections/CaseStudy";
import Demos from "../components/sections/Demos";
import CTA from "../components/sections/CTA";

export default function Landing() {
    return (
        <div className="min-h-screen bg-slate-50 text-slate-900">
            <Navbar />

            {/* Navbar is fixed (h-16), so we offset the page content */}
            <main className="pt-16">
                <Hero />
                <ProblemOverview />
                <ApproachModel />
                <Industries />
                <CaseStudy />
                <Demos />
                <CTA />
            </main>

            <Footer />
        </div>
    );
}