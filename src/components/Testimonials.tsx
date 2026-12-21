import { useState, useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Link } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import ReviewForm from "./ReviewForm";

interface Review {
  id: string;
  rating: number;
  text: string | null;
  reviewer_name: string | null;
  company: string | null;
  created_at: string;
}

const Testimonials = () => {
  const reduce = useReducedMotion();
  const { toast } = useToast();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [showAll, setShowAll] = useState(false);

  const fetchReviews = async () => {
    try {
      const { data, error } = await supabase
        .from("reviews_public")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      setReviews(data || []);
    } catch (error) {
      console.error("Error fetching reviews:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteReview = async (reviewId: string) => {
    try {
      // Get the session ID from localStorage for secure deletion
      const sessionId = localStorage.getItem('userReviewSessionId');
      
      if (!sessionId) {
        toast({
          title: "Cannot delete review",
          description: "Session information not found. You can only delete reviews from your current session.",
          variant: "destructive",
        });
        return;
      }

      const { data, error } = await supabase.functions.invoke('delete-review', {
        body: { reviewId, sessionId },
      });

      if (error) throw error;

      if (data?.error) {
        toast({
          title: "Cannot delete review",
          description: data.error === 'Unauthorized to delete this review' 
            ? "You can only delete your own reviews"
            : data.error,
          variant: "destructive",
        });
        return;
      }

      // Clear localStorage on successful deletion
      if (localStorage.getItem('userReviewId') === reviewId) {
        localStorage.removeItem('userReviewId');
        localStorage.removeItem('userReviewSessionId');
      }

      toast({
        title: "Success",
        description: "Review deleted successfully",
      });

      fetchReviews();
    } catch (error) {
      console.error('Error deleting review:', error);
      toast({
        title: "Error",
        description: "Failed to delete review",
        variant: "destructive",
      });
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);


  const avg = reviews.length ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length : 0;
  const [lead, ...rest] = reviews;
  const visibleRest = showAll ? rest : rest.slice(0, 3);
  const ease = [0.19, 1, 0.22, 1] as const;
  const rise = (i = 0) => ({
    initial: { opacity: 0, y: reduce ? 0 : 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.3 },
    transition: { duration: 0.8, ease, delay: reduce ? 0 : i * 0.08 },
  });
  const when = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { month: "long", year: "numeric" });
  const who = (r: Review) => r.reviewer_name || "Verified client";
  const mine = (r: Review) => localStorage.getItem("userReviewId") === r.id;

  const RemoveMine = ({ r }: { r: Review }) =>
    mine(r) ? (
      <button
        type="button"
        onClick={() => handleDeleteReview(r.id)}
        className="font-satoshi text-xs text-[#E8E4D9]/40 underline decoration-[#E8E4D9]/20 underline-offset-4 transition-colors hover:text-red-300"
      >
        Remove my review
      </button>
    ) : null;

  return (
    <section id="reviews" className="relative scroll-mt-20 border-t border-[#E8E4D9]/[0.06] px-5 py-24 md:px-12 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.78fr_1.22fr] lg:gap-20">
        {/* Left: the score, held in place while the quotes scroll past. */}
        <motion.div {...rise()} className="self-start lg:sticky lg:top-28">
          <p className="mb-5 font-satoshi text-xs font-medium uppercase tracking-[0.3em] text-[#00CFFF]">
            Client reviews
          </p>
          <h2 className="font-clash text-[clamp(2.2rem,4.5vw,3.6rem)] font-semibold leading-[1.04] tracking-[-0.02em] text-[#E8E4D9]">
            {reviews.length || isLoading ? "Straight from the people who hired us." : "Had a site built by us? Tell people how it went."}
          </h2>

          {reviews.length > 0 && (
            <div className="mt-10 flex items-end gap-5">
              <span className="obs-grad-text font-clash text-[clamp(5rem,10vw,7.5rem)] font-semibold leading-[0.8] tracking-[-0.04em]">
                {avg.toFixed(1)}
              </span>
              <div className="pb-1">
                <div className="mb-2 flex gap-1" aria-label={`Average ${avg.toFixed(1)} out of 5`}>
                  {[1, 2, 3, 4, 5].map((n) => (
                    <span key={n} className="relative h-1 w-7 overflow-hidden rounded-full bg-[#E8E4D9]/12">
                      <motion.span
                        className="absolute inset-y-0 left-0 bg-gradient-to-r from-[#1A6FD4] to-[#00CFFF]"
                        initial={{ width: reduce ? `${Math.min(1, Math.max(0, avg - n + 1)) * 100}%` : 0 }}
                        whileInView={{ width: `${Math.min(1, Math.max(0, avg - n + 1)) * 100}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, ease, delay: 0.3 + n * 0.08 }}
                      />
                    </span>
                  ))}
                </div>
                <p className="font-satoshi text-sm text-[#E8E4D9]/55">
                  out of 5, from {reviews.length} {reviews.length === 1 ? "client" : "clients"}
                </p>
              </div>
            </div>
          )}

          <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Link
              to="/contact"
              className="rounded-full bg-[#E8E4D9] px-6 py-3.5 font-satoshi text-sm font-semibold text-[#06080C] transition-transform hover:-translate-y-0.5"
            >
              Start your project
            </Link>
            <button
              type="button"
              onClick={() => setShowForm((v) => !v)}
              aria-expanded={showForm}
              className="group font-satoshi text-sm font-medium text-[#E8E4D9]/75 transition-colors hover:text-[#E8E4D9]"
            >
              <span className="bg-gradient-to-r from-[#1A6FD4] to-[#00CFFF] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-1 transition-[background-size] duration-300 group-hover:bg-[length:100%_1px]">
                {showForm ? "Close the form" : "Worked with us? Leave a review"}
              </span>
            </button>
          </div>
        </motion.div>

        {/* Right: the words themselves. */}
        <div>
          <AnimatePresence initial={false}>
            {showForm && (
              <motion.div
                key="form"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.5, ease }}
                className="overflow-hidden"
              >
                <div className="mb-16 border-b border-[#E8E4D9]/10 pb-14">
                  <ReviewForm
                    onReviewSubmitted={() => {
                      setShowForm(false);
                      fetchReviews();
                    }}
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {isLoading ? (
            <div className="space-y-4" aria-label="Loading reviews">
              {[92, 78, 85, 40].map((w) => (
                <div key={w} className="h-6 animate-pulse rounded bg-[#E8E4D9]/[0.06]" style={{ width: `${w}%` }} />
              ))}
            </div>
          ) : !lead ? (showForm ? null : (
            <motion.div {...rise(1)}>
              <p className="font-clash text-[clamp(1.8rem,3.4vw,2.6rem)] font-medium leading-[1.15] text-[#E8E4D9]/85">
                Nothing published here yet. If we&rsquo;ve built your site, yours can be the first.
              </p>
              <button
                type="button"
                onClick={() => setShowForm(true)}
                className="mt-8 rounded-full border border-[#E8E4D9]/20 px-6 py-3 font-satoshi text-sm font-medium text-[#E8E4D9] transition-colors hover:border-[#00CFFF]/60"
              >
                Write the first review
              </button>
            </motion.div>
          )) : (
            <>
              <motion.figure {...rise(1)} className="relative pt-14 lg:pt-0">
                <span
                  aria-hidden
                  className="obs-grad-text pointer-events-none absolute -left-1 top-0 select-none lg:-left-6 lg:-top-14 font-clash text-[9rem] font-semibold leading-none opacity-80"
                >
                  &ldquo;
                </span>
                <blockquote className="relative font-clash text-[clamp(1.6rem,3vw,2.5rem)] font-medium leading-[1.2] tracking-[-0.01em] text-[#E8E4D9]">
                  {lead.text || `${lead.rating} out of 5 — no comment left, the score says it.`}
                </blockquote>
                <figcaption className="mt-8 flex flex-wrap items-baseline gap-x-3 gap-y-1 font-satoshi text-sm">
                  <span className="font-semibold text-[#E8E4D9]">{who(lead)}</span>
                  {lead.company && <span className="text-[#E8E4D9]/55">{lead.company}</span>}
                  <span className="text-[#E8E4D9]/35">· {when(lead.created_at)} · {lead.rating}/5</span>
                  <RemoveMine r={lead} />
                </figcaption>
              </motion.figure>

              {visibleRest.length > 0 && (
                <ol className="mt-16">
                  {visibleRest.map((r, i) => (
                    <motion.li key={r.id} {...rise(i)} className="relative py-9">
                      <motion.span
                        aria-hidden
                        className="absolute inset-x-0 top-0 h-px origin-left bg-[#E8E4D9]/10"
                        initial={{ scaleX: reduce ? 1 : 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.9, ease }}
                      />
                      <div className="grid gap-5 md:grid-cols-[1fr_11rem] md:gap-10">
                        <p className="font-satoshi text-lg leading-relaxed text-[#E8E4D9]/80">
                          {r.text ? <>&ldquo;{r.text}&rdquo;</> : <span className="text-[#E8E4D9]/45">Left a {r.rating}/5 score, no comment.</span>}
                        </p>
                        <div className="font-satoshi text-sm md:text-right">
                          <p className="font-semibold text-[#E8E4D9]">{who(r)}</p>
                          {r.company && <p className="text-[#E8E4D9]/55">{r.company}</p>}
                          <p className="mt-1 text-[#E8E4D9]/35">{when(r.created_at)} · {r.rating}/5</p>
                          <div className="mt-2"><RemoveMine r={r} /></div>
                        </div>
                      </div>
                    </motion.li>
                  ))}
                </ol>
              )}

              {rest.length > 3 && (
                <button
                  type="button"
                  onClick={() => setShowAll((v) => !v)}
                  className="mt-4 border-t border-[#E8E4D9]/10 pt-6 font-satoshi text-sm font-medium text-[#E8E4D9]/70 transition-colors hover:text-[#00CFFF]"
                >
                  {showAll ? "Show fewer" : `Read all ${reviews.length} reviews`}
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
