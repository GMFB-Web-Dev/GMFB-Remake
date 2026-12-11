import type { Metadata } from "next";
import { pageMetadata } from "../lib/site";
import { optimizedImageSource } from "../lib/image-assets";
import { StoryGrid } from "../components/home-interactions";
import { ProjectCarousel } from "../components/project-carousel";
import { CallToAction, Media, PageHero, SectionHeading } from "../components/site-ui";

export const metadata: Metadata = pageMetadata({ path: "/portfolio", title: "Portfolio | GMFB", description: "Explore websites, marketing, content and capability work GMFB has created for Kiwi trade and construction businesses." });

const websites = [
  { title: "Mitchell Construction", category: "Builders", image: "/figma/pages/portfolio-media-block3.png", href: "https://mitchellconstruction.co.nz/" },
  { title: "Visionary Outdoor Solutions", category: "Landscaping", image: "/figma/pages/portfolio-media-block4.png", href: "https://www.vosltd.co.nz/" },
  { title: "Williams Drainage", category: "Civil", image: "/figma/pages/portfolio-media-block5.png", href: "https://williamsdrainageandcivil.co.nz/" },
  { title: "Narlo Builders", category: "Builders", image: "/assets/website-narlo-builders.png", href: "https://narlobuilders.co.nz/" },
  { title: "Travis Wood Builders", category: "Builders", image: "/assets/website-travis-wood-builders.png", href: "https://www.traviswoodbuilder.co.nz/" },
  { title: "FLWLSS Carpentry", category: "Carpentry", image: "/assets/website-flwlss-carpentry.png", href: "https://flwlss.nz/" },
];
const documents = [
  { title: "MR Thom & Ria Gleeson Builders", category: "Capability statement", image: "/figma/pages/portfolio-media-block7.png", download: "/downloads/MR-Thom-and-Ria-Gleeson-Builders-Capability-Statement.pdf" },
  { title: "Allendale Electrical", category: "Capability statement", image: "/figma/pages/portfolio-media-block8.png", download: "/downloads/Allendale-Electrical-Capability-Statement.pdf" },
  { title: "Mitchell Construction", category: "Tendering", image: "/assets/mitchell-construction-tendering.png", download: "/downloads/Mitchell-Construction-Tender-Proposal.pdf" },
  { title: "Zion Fire", category: "Capability statement", image: "/assets/zion-fire-capability.png", download: "/downloads/Zion-Fire-Capability-Statement.pdf" },
];
const reviews = [
  { name: "Josh M.", role: "Residential builder", quote: "GMFB cut through the noise and gave us a clear plan. The leads are better, and the whole team knows what good looks like now." },
  { name: "Sarah T.", role: "Commercial contractor", quote: "They understood our business quickly and turned a complicated capability story into something clients actually wanted to read." },
  { name: "Mike R.", role: "Electrical services", quote: "Practical, honest and always focused on the result. We stopped chasing every job and started winning the right ones." },
];
export default function PortfolioPage() {
  return (
    <main className="inner-page portfolio-page">
      <PageHero title="What good" accent="work looks like." image="/figma/pages/portfolio-hero-content.png" alt="GMFB with a client at a construction project" />
      <section className="page-section portfolio-featured"><SectionHeading>Work that earns <span>its keep.</span></SectionHeading>
        <article id="david-reid-homes" className="portfolio-primary">
          <a href="https://davidreidhomes.co.nz/" target="_blank" rel="noopener noreferrer" aria-label="View David Reid Homes website"><Media src="/figma/pages/portfolio-media-block.png" alt="A completed David Reid Homes architectural home" /></a>
          <div className="portfolio-caption"><h3>David Reid Homes</h3><span>Marketing &amp; content</span></div>
          <a className="gmfb-button portfolio-primary__button" href="https://davidreidhomes.co.nz/" target="_blank" rel="noopener noreferrer">View project</a>
        </article>
        <article id="summit-builders" className="portfolio-project"><a className="portfolio-project__media portfolio-project__website" href="https://summitbuildersltd.co.nz/" target="_blank" rel="noopener noreferrer" aria-label="Visit Summit Builders website"><Media src="/figma/pages/portfolio-media-block1.png" alt="The complete Summit Builders website preview" /></a><div className="page-copy"><SectionHeading>Summit <span>Builders.</span></SectionHeading><p>We built Summit Builders a clean, hard-working website that puts their projects first, makes their services easy to understand and gives potential clients a clear path to get in touch.</p><span className="project-category">Website</span><a className="gmfb-button" href="https://summitbuildersltd.co.nz/" target="_blank" rel="noopener noreferrer">View work</a></div></article>
        <article id="pink-beluga" className="portfolio-project portfolio-project--reverse portfolio-project--pink-beluga"><div className="page-copy"><SectionHeading>Pink <span>Beluga.</span></SectionHeading><p>We produced engaging media content that captures Pink Beluga’s expertise, team and civil construction projects, showcasing the people and quality of work behind the business.</p><span className="project-category">Media content</span><a className="gmfb-button" href="https://www.instagram.com/pinkbelugacivil/" target="_blank" rel="noopener noreferrer">View work</a></div><a className="portfolio-project__media" href="https://www.instagram.com/pinkbelugacivil/" target="_blank" rel="noopener noreferrer" aria-label="View Pink Beluga on Instagram"><Media src="/assets/pink-beluga-feature.png" alt="A Pink Beluga team member at work on a civil construction project" position="center 10%" /></a></article>
      </section>
      <section className="page-section portfolio-websites"><SectionHeading>Websites.</SectionHeading><ProjectCarousel projects={websites} name="website projects" /></section>
      <section className="page-section portfolio-marketing"><SectionHeading>Marketing <span>&amp; content.</span></SectionHeading><figure className="portfolio-video"><video autoPlay muted loop playsInline preload="metadata" poster={optimizedImageSource("/assets/pink-beluga-poster.png")} aria-label="Pink Beluga campaign video"><source src="/assets/pink-beluga.m4v" type="video/mp4" /></video><figcaption><h3><a href="https://www.instagram.com/pinkbelugacivil/" target="_blank" rel="noopener noreferrer" aria-label="View Pink Beluga on Instagram">Pink Beluga</a></h3><span>Campaign</span></figcaption></figure><div className="portfolio-marketing__grid"><a href="https://www.instagram.com/soul_meat_albany/" target="_blank" rel="noopener noreferrer" aria-label="View Soul Meat on Instagram"><div className="page-media portfolio-marketing__video"><video autoPlay muted loop playsInline preload="metadata" poster={optimizedImageSource("/assets/soul-meat-poster.jpg")} aria-label="Soul Meat media content video"><source src="/videos/portfolio/soul-meat.mp4" type="video/mp4" />View Soul Meat on Instagram.</video></div><div className="portfolio-caption"><h3>Soul Meat</h3><span>Media content</span></div></a><a href="https://www.instagram.com/davidreidhomes/" target="_blank" rel="noopener noreferrer" aria-label="View David Reid Homes on Instagram"><div className="page-media portfolio-marketing__video"><video autoPlay muted loop playsInline preload="metadata" poster="/videos/portfolio/david-reid-homes.jpg" aria-label="David Reid Homes media content video"><source src="/videos/portfolio/david-reid-homes.mp4" type="video/mp4" />View David Reid Homes on Instagram.</video></div><div className="portfolio-caption"><h3>David Reid Homes</h3><span>Media content</span></div></a></div></section>
      <section className="page-section portfolio-documents"><SectionHeading>Tendering <span>&amp; capability.</span></SectionHeading><ProjectCarousel projects={documents} name="capability projects" documents /></section>
      <section id="client-stories" className="page-section portfolio-stories"><SectionHeading>Their words, <span>not ours.</span></SectionHeading><StoryGrid featured /></section>
      <section id="client-reviews" className="page-section portfolio-reviews">
        <SectionHeading>Good work gets <span>talked about.</span></SectionHeading>
        <div className="reviews-grid" data-reveal>
          {reviews.map((review) => (
            <article key={review.name}>
              <p className="review-stars" aria-label="5 out of 5 stars"><span aria-hidden="true">★★★★★</span></p>
              <blockquote>“{review.quote}”</blockquote>
              <div><h3>{review.name}</h3><p>{review.role}</p></div>
            </article>
          ))}
        </div>
      </section>
      <CallToAction image="/figma/cta.png" />
    </main>
  );
}
