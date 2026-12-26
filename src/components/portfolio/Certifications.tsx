import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ExternalLink,
  Building2,
  Eye,
  X,
  ZoomIn,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

export type AuthorityGroupId =
  | "claude-academy"
  | "google"
  | "aws"
  | "udemy"
  | "hackerrank";

export interface CertificateItem {
  id: string;
  title: string;
  authority: string;
  authorityGroup: AuthorityGroupId;
  date: string;
  image: string;
  link?: string;
  shortDescription: string;
}

interface AuthorityGroupMeta {
  id: AuthorityGroupId;
  label: string;
}

const authorityGroups: AuthorityGroupMeta[] = [
  { id: "claude-academy", label: "Claude Academy" },
  { id: "google", label: "Google" },
  { id: "aws", label: "AWS" },
  { id: "udemy", label: "Udemy" },
  { id: "hackerrank", label: "HackerRank" },
];

const certificates: CertificateItem[] = [
  {
    id: "cert-9",
    title: "Claude Code in action",
    authority: "Claude Academy",
    authorityGroup: "claude-academy",
    date: "December 26, 2026",
    image: "/certificates/claude-code-in-action.png",
    link: "https://academy.claude.com/verify/9543d37153f52a38b9e0bd3deb3144c9",
    shortDescription:
      "Course completion badge for completing Claude Code in action from Claude Academy.",
  },
  {
    id: "cert-8",
    title: "Claude 101",
    authority: "Claude Academy",
    authorityGroup: "claude-academy",
    date: "December 25, 2026",
    image: "/certificates/claude-101.png",
    link: "https://academy.claude.com/verify/d019917aae7c7dc4764f627649aa7fe7",
    shortDescription:
      "Course completion badge for completing Claude 101 from Claude Academy.",
  },
  {
    id: "cert-7",
    title: "Google AI Educator Series",
    authority: "Google for Education",
    authorityGroup: "google",
    date: "December 16, 2026",
    image: "/certificates/Google_By_Educator.png",
    link: "https://edu.google.accredible.com/d3128905-0af1-4285-b932-6e5cdac13eaf",
    shortDescription:
      "Certificate of attendance for completing 3 hours of the Google AI Educator Series for India (Gemini for Education). Credential ID: 204198922.",
  },
  {
    id: "cert-6",
    title: "Certificate of Participation",
    authority: "Google Developer Groups Cloud Kochi",
    authorityGroup: "google",
    date: "November 14, 2026",
    image: "/certificates/GDG.jpeg",
    link: "#",
    shortDescription:
      "Certificate of participation in Google Cloud Community Day Kochi 2026, recognizing active participation and contribution to the exchange of knowledge and ideas.",
  },
  {
    id: "cert-1",
    title: "Attention is All You Web (GDG Cloud Kochi)",
    authority: "Google Developer Groups",
    authorityGroup: "google",
    date: "September 12, 2026",
    image: "/certificates/gdg-cloud-kochi.png",
    link: "#",
    shortDescription: "8 hours of intensive professional development on modern web tooling, AI integration, and scalable cloud architectures.",
  },
  {
    id: "cert-2",
    title: "Introduction to AWS Certification",
    authority: "AWS Training & Certification",
    authorityGroup: "aws",
    date: "June 08, 2026",
    image: "/certificates/aws-introduction.png",
    link: "#",
    shortDescription: "Foundational understanding of AWS cloud platform, core services, security compliance, and global architecture.",
  },
  {
    id: "cert-3",
    title: "AWS Bootcamp - From Scratch",
    authority: "Udemy",
    authorityGroup: "udemy",
    date: "March 9, 2026",
    image: "/certificates/aws-bootcamp-udemy.png",
    link: "https://ude.my/UC-879c981c-c1a1-486e-a730-8d5c5334841",
    shortDescription: "Comprehensive AWS cloud essentials, EC2 instances, S3 storage, IAM policies, and cloud infrastructure management.",
  },
  {
    id: "cert-4",
    title: "Docker Certification",
    authority: "Udemy",
    authorityGroup: "udemy",
    date: "January 18, 2026",
    image: "/certificates/docker-udemy.png",
    link: "https://ude.my/UC-4438aeaf-eff6-48b4-9bff-ba48079830ed",
    shortDescription: "Containerization fundamentals, Docker architecture, multi-container applications, and container deployment workflows.",
  },
  {
    id: "cert-5",
    title: "Software Engineer Intern Certification",
    authority: "HackerRank",
    authorityGroup: "hackerrank",
    date: "January 10, 2026",
    image: "/certificates/hackerrank-swe-intern.png",
    link: "https://www.hackerrank.com/certificates/FABEFCE71BCF",
    shortDescription: "Role certification assessing algorithmic problem solving, data structures, and core software engineering capabilities.",
  },
];

export interface CertificationLogo {
  id: string;
  name: string;
  logoSrc: string;
  sizeClass?: string;
  showName?: boolean;
}

const certificationLogos: CertificationLogo[] = [
  {
    id: "google",
    name: "Google",
    logoSrc: "/certificates/logos/google.png",
  },
  {
    id: "google-ai",
    name: "Google AI / Gemini",
    logoSrc: "/certificates/logos/google-ai.png",
    sizeClass: "w-36 h-28 sm:w-56 sm:h-44",
  },
  {
    id: "claude",
    name: "Claude by Anthropic",
    logoSrc: "/certificates/logos/claude_logo.png",
    sizeClass: "w-36 h-28 sm:w-56 sm:h-44",
  },
  {
    id: "google-cloud-community",
    name: "Google Cloud Community",
    logoSrc: "/certificates/logos/google-cloud.png",
    sizeClass: "w-36 h-28 sm:w-56 sm:h-44",
  },
  {
    id: "aws",
    name: "Amazon Web Services",
    logoSrc: "/certificates/logos/aws.png",
  },
  {
    id: "udemy",
    name: "Udemy",
    logoSrc: "/certificates/logos/udemy.png",
  },
  {
    id: "hackerrank",
    name: "HackerRank",
    logoSrc: "/certificates/logos/hackerrank.png",
    sizeClass: "w-36 h-28 sm:w-56 sm:h-44",
  },
  {
    id: "leetcode",
    name: "LeetCode",
    logoSrc: "/certificates/logos/leetcode.png",
    sizeClass: "w-36 h-28 sm:w-56 sm:h-44",
  },
  {
    id: "jain",
    name: "JAIN University",
    logoSrc: "/certificates/logos/jain-university.png",
  },
  {
    id: "kerala-university",
    name: "University of Kerala",
    logoSrc: "/certificates/logos/kerala-university.png",
    sizeClass: "w-10 h-10 sm:w-14 sm:h-14",
    showName: true,
  },
];

// Deterministic shuffled order for the second marquee row (avoids SSR hydration mismatch)
const shuffledLogoOrder = [
  "leetcode",
  "claude",
  "aws",
  "kerala-university",
  "google-cloud-community",
  "udemy",
  "google-ai",
  "jain",
  "hackerrank",
  "google",
];

const shuffledCertificationLogos: CertificationLogo[] = shuffledLogoOrder
  .map((id) => certificationLogos.find((logo) => logo.id === id))
  .filter((logo): logo is CertificationLogo => Boolean(logo));

const LogoMarqueeRow = ({
  logos,
  directionClass,
}: {
  logos: CertificationLogo[];
  directionClass: string;
}) => (
  <div className={`flex w-max -my-6 sm:-my-10 ${directionClass}`}>
    {[0, 1].map((dupIdx) => (
      <div key={dupIdx} className="flex items-center gap-6 sm:gap-14 pr-6 sm:pr-14">
        {logos.map((item) => (
          <div
            key={`${dupIdx}-${item.id}`}
            title={item.name}
            className="flex items-center justify-center gap-2 sm:gap-2.5 shrink-0 transition-transform duration-300 hover:scale-110"
          >
            <div
              className={`flex items-center justify-center shrink-0 ${item.sizeClass ?? "w-24 h-24 sm:w-28 sm:h-28"
                }`}
            >
              <img
                src={item.logoSrc}
                alt={item.name}
                width={120}
                height={120}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-contain"
              />
            </div>
            {item.showName && (
              <span className="text-sm sm:text-lg font-semibold text-foreground whitespace-nowrap">
                {item.name}
              </span>
            )}
          </div>
        ))}
      </div>
    ))}
  </div>
);

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
    },
  },
};

interface LightboxState {
  groupLabel: string;
  items: CertificateItem[];
  index: number;
}

const Certifications = () => {
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);
  const [activeCardIndex, setActiveCardIndex] = useState<Record<string, number>>({});

  const groupedCertificates = authorityGroups
    .map((group) => ({
      ...group,
      items: certificates.filter((cert) => cert.authorityGroup === group.id),
    }))
    .filter((group) => group.items.length > 0);

  const cycleGroupCard = (groupId: string, total: number) => {
    setActiveCardIndex((prev) => ({
      ...prev,
      [groupId]: ((prev[groupId] ?? 0) + 1) % total,
    }));
  };

  return (
    <section className="py-5 bg-transparent relative overflow-x-clip" id="certifications">
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-4"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Licenses & Credentials
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Certifications
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-sm md:text-base">
            Verified certifications, technical workshops, and credentials validating my technical expertise
          </p>
        </motion.div>
        {/* Certification Authority Logos Marquees (Opposite Directions) */}
        <div
          className="relative max-w-7xl mx-auto mb-5 py-4 sm:py-6 overflow-hidden select-none flex flex-col gap-0"
          style={{
            maskImage: "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
          }}
        >
          <LogoMarqueeRow logos={certificationLogos} directionClass="animate-marquee-left" />
          <LogoMarqueeRow logos={shuffledCertificationLogos} directionClass="animate-marquee-right" />
        </div>

        {/* Authority-Grouped Stacked Certificate Cards Swiper */}
        <div className="max-w-7xl mx-auto relative sm:px-2">
          <Carousel
            opts={{
              align: "start",
              dragFree: false,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-3 sm:-ml-4 pt-5 pb-3">
              {groupedCertificates.map((group) => {
                const currentIdx = (activeCardIndex[group.id] ?? 0) % group.items.length;
                const frontCert = group.items[currentIdx];
                const backCert =
                  group.items.length > 1
                    ? group.items[(currentIdx + 1) % group.items.length]
                    : null;
                const hasMultiple = group.items.length > 1;

                return (
                  <CarouselItem
                    key={group.id}
                    className="pl-3 sm:pl-4 basis-[82%] sm:basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/5"
                  >
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      whileHover={{ y: -5 }}
                      transition={{ duration: 0.25 }}
                      className="group h-full flex flex-col justify-between rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300 shadow-sm hover:shadow-md relative z-10 overflow-visible"
                    >
                      {/* Stacked Certificate Image Deck */}
                      <div className={`relative w-full ${hasMultiple ? "pr-2.5" : ""}`}>
                        {/* Peeking Back Card */}
                        {backCert && (
                          <div
                            onClick={() => cycleGroupCard(group.id, group.items.length)}
                            title={`Next: ${backCert.title}`}
                            className="absolute inset-0 translate-x-2 -translate-y-2.5 rounded-2xl bg-card border border-border overflow-hidden shadow-sm cursor-pointer z-0 transition-transform duration-300 group-hover:translate-x-2.5 group-hover:-translate-y-3"
                          >
                            <img
                              src={backCert.image}
                              alt={backCert.title}
                              loading="lazy"
                              decoding="async"
                              className="w-full h-full object-cover opacity-90"
                            />
                            <div className="absolute top-2 right-2 text-[10px] font-medium text-foreground bg-background/95 backdrop-blur-md px-2 py-0.5 rounded-md border border-border shadow-sm">
                              <span>{backCert.date}</span>
                            </div>
                          </div>
                        )}

                        {/* Front Certificate Card */}
                        <div
                          onClick={() =>
                            setLightbox({
                              groupLabel: group.label,
                              items: group.items,
                              index: currentIdx,
                            })
                          }
                          className="relative z-10 aspect-[16/11] w-full bg-muted/70 overflow-hidden rounded-t-2xl border-b border-border cursor-pointer group/img shadow-sm"
                        >
                          <img
                            src={frontCert.image}
                            alt={frontCert.title}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover group-hover/img:scale-105 transition-transform duration-300"
                          />

                          {/* Hover overlay with zoom icon */}
                          <div className="absolute inset-0 bg-background/50 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center gap-1.5 text-foreground font-medium text-xs backdrop-blur-[2px]">
                            <ZoomIn className="w-4 h-4 text-primary" />
                            <span>Preview Certificate</span>
                          </div>

                          {/* Date Badge */}
                          <div className="absolute top-2.5 right-2.5 flex items-center gap-1 text-[10px] font-medium text-foreground bg-background/95 backdrop-blur-md px-2 py-0.5 rounded-md border border-border shadow-sm">
                            <span>{frontCert.date}</span>
                          </div>
                        </div>
                      </div>

                      {/* Card Body */}
                      <div className="p-4 flex flex-col flex-1 justify-between">
                        <div>
                          {/* Authority */}
                          <div className="flex items-center justify-between gap-2 mb-1.5">
                            <div className="flex items-center gap-1.5 text-xs font-semibold text-primary min-w-0">
                              <Building2 className="w-3.5 h-3.5 shrink-0" />
                              <span className="truncate">{group.label}</span>
                            </div>
                            {hasMultiple && (
                              <button
                                onClick={() => cycleGroupCard(group.id, group.items.length)}
                                className="text-[11px] font-medium text-muted-foreground hover:text-primary transition-colors shrink-0"
                                title="Switch certificate"
                              >
                                {currentIdx + 1} / {group.items.length}
                              </button>
                            )}
                          </div>

                          {/* Group Title */}
                          <h3 className="text-sm xl:text-[15px] font-bold text-foreground mb-1 group-hover:text-primary transition-colors line-clamp-1">
                            {group.label} Certificates
                          </h3>

                          {/* Certificate Count */}
                          <p className="text-xs text-muted-foreground mb-3.5">
                            {group.items.length}{" "}
                            {group.items.length === 1 ? "Certificate" : "Certificates"}
                          </p>
                        </div>

                        {/* Links */}
                        <div className="flex items-center gap-2 pt-2 border-t border-border/40">
                          <button
                            onClick={() =>
                              setLightbox({
                                groupLabel: group.label,
                                items: group.items,
                                index: currentIdx,
                              })
                            }
                            className="flex-1 inline-flex items-center justify-center gap-1 px-2.5 py-2 text-xs font-medium rounded-lg bg-muted hover:bg-muted/80 text-foreground transition-colors"
                          >
                            <Eye className="w-3.5 h-3.5 shrink-0" />
                            <span>Preview</span>
                          </button>

                          {frontCert.link && frontCert.link !== "#" && (
                            <a
                              href={frontCert.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex-1 inline-flex items-center justify-center gap-1 px-2.5 py-2 text-xs font-semibold rounded-lg bg-primary/10 hover:bg-primary text-primary hover:text-primary-foreground transition-colors"
                            >
                              <span>Verify</span>
                              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                            </a>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  </CarouselItem>
                );
              })}
            </CarouselContent>
            <CarouselPrevious className="hidden sm:flex -left-4 bg-background/90 backdrop-blur-sm border-border shadow-md disabled:opacity-0" />
            <CarouselNext className="hidden sm:flex -right-4 bg-background/90 backdrop-blur-sm border-border shadow-md disabled:opacity-0" />
            <div className="flex sm:hidden items-center justify-center gap-3 mt-2">
              <CarouselPrevious className="static translate-y-0 h-8 w-8 bg-background/90 border-border shadow-sm" />
              <span className="text-[11px] text-muted-foreground font-medium">
                Swipe to explore
              </span>
              <CarouselNext className="static translate-y-0 h-8 w-8 bg-background/90 border-border shadow-sm" />
            </div>
          </Carousel>
        </div>
      </div>

      {/* Lightbox / Modal for Certificate Preview */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-50 bg-background/80 backdrop-blur-md flex items-center justify-center p-4 md:p-8"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full max-h-[90vh] overflow-y-auto bg-card border border-border rounded-2xl shadow-2xl p-3 md:p-5"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between px-2 pb-3 mb-3 border-b border-border gap-3">
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-primary">
                    {lightbox.items[lightbox.index].authority} ·{" "}
                    {lightbox.items[lightbox.index].date}
                  </p>
                  <h4 className="text-sm md:text-base font-semibold text-foreground truncate">
                    {lightbox.items[lightbox.index].title}
                  </h4>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {lightbox.items[lightbox.index].link &&
                    lightbox.items[lightbox.index].link !== "#" && (
                      <a
                        href={lightbox.items[lightbox.index].link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-primary/10 hover:bg-primary text-primary hover:text-primary-foreground transition-colors"
                      >
                        <span>Verify</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  <button
                    onClick={() => setLightbox(null)}
                    className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Main Preview Image with Prev/Next Controls */}
              <div className="relative rounded-xl overflow-hidden bg-muted/40 max-h-[55vh] sm:max-h-[65vh] flex items-center justify-center">
                <img
                  src={lightbox.items[lightbox.index].image}
                  alt={lightbox.items[lightbox.index].title}
                  className="max-h-[55vh] sm:max-h-[65vh] w-auto object-contain mx-auto"
                />

                {lightbox.items.length > 1 && (
                  <>
                    <button
                      onClick={() =>
                        setLightbox((prev) =>
                          prev
                            ? {
                                ...prev,
                                index:
                                  (prev.index - 1 + prev.items.length) %
                                  prev.items.length,
                              }
                            : null
                        )
                      }
                      className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-background/90 border border-border text-foreground hover:bg-primary hover:text-primary-foreground shadow-md transition-colors"
                      aria-label="Previous certificate"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() =>
                        setLightbox((prev) =>
                          prev
                            ? {
                                ...prev,
                                index: (prev.index + 1) % prev.items.length,
                              }
                            : null
                        )
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-background/90 border border-border text-foreground hover:bg-primary hover:text-primary-foreground shadow-md transition-colors"
                      aria-label="Next certificate"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>

              {/* Description & Multi-certificate Thumbnail Strip */}
              <p className="text-xs text-muted-foreground mt-3 px-1">
                {lightbox.items[lightbox.index].shortDescription}
              </p>

              {lightbox.items.length > 1 && (
                <div className="flex items-center gap-2.5 mt-3 pt-3 border-t border-border/60 overflow-x-auto pb-1">
                  {lightbox.items.map((item, idx) => (
                    <button
                      key={item.id}
                      onClick={() =>
                        setLightbox((prev) =>
                          prev ? { ...prev, index: idx } : null
                        )
                      }
                      className={`relative shrink-0 w-24 aspect-[16/11] rounded-lg overflow-hidden border-2 transition-all ${
                        idx === lightbox.index
                          ? "border-primary ring-2 ring-primary/20"
                          : "border-border opacity-60 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Certifications;
