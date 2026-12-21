import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

const ReviewForm = ({ onReviewSubmitted }: { onReviewSubmitted: () => void }) => {
  const { toast } = useToast();
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [text, setText] = useState("");
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (rating === 0) {
      toast({
        title: "Please select a rating",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const { data, error } = await supabase.functions.invoke('submit-review', {
        body: {
          rating,
          text: text.trim() || null,
          reviewer_name: name.trim() || null,
          company: company.trim() || null,
        },
      });


      if (error) {
        console.error('Supabase function error:', error);
        throw error;
      }

      if (data?.error) {
        toast({
          title: "Review limit reached",
          description: data.message || "You already have an active review. Please delete your existing review before submitting a new one.",
          variant: "destructive",
        });
        return;
      }

      // Store review ID and session ID in localStorage for deletion capability
      if (data?.reviewId) {
        localStorage.setItem('userReviewId', data.reviewId);
      }
      if (data?.sessionId) {
        localStorage.setItem('userReviewSessionId', data.sessionId);
      }

      toast({
        title: "Review submitted!",
        description: "Thank you! Your review will appear once it's been approved.",
      });

      setRating(0);
      setText("");
      setName("");
      setCompany("");
      onReviewSubmitted();
    } catch (error) {
      console.log("Review submission error:", error);
      toast({
        title: "Error submitting review",
        description: error instanceof Error ? error.message : "Please try again later.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const field =
    "w-full border-0 border-b border-[#E8E4D9]/15 bg-transparent px-0 py-3 font-satoshi text-base text-[#E8E4D9] placeholder:text-[#E8E4D9]/30 transition-colors focus:border-[#00CFFF] focus:outline-none focus:ring-0";
  const label = "block font-satoshi text-[11px] font-medium uppercase tracking-[0.28em] text-[#E8E4D9]/45";
  const shown = hoveredRating || rating;
  const verdict = ["Tap a score", "Poor", "Below par", "Decent", "Very good", "Outstanding"][shown];

  return (
    <form onSubmit={handleSubmit} className="space-y-9">
      <fieldset>
        <legend className={label}>Your score *</legend>
        <div className="mt-4 flex items-center gap-5">
          <div className="flex overflow-hidden rounded-full border border-[#E8E4D9]/15" onMouseLeave={() => setHoveredRating(0)}>
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                type="button"
                aria-label={`${n} out of 5`}
                aria-pressed={rating === n}
                onClick={() => setRating(n)}
                onMouseEnter={() => setHoveredRating(n)}
                className={`h-11 w-11 border-l border-[#E8E4D9]/10 font-clash text-base font-semibold transition-colors first:border-l-0 sm:w-12 ${
                  n <= shown ? "bg-gradient-to-r from-[#1A6FD4] to-[#00CFFF] text-[#06080C]" : "text-[#E8E4D9]/50 hover:text-[#E8E4D9]"
                }`}
              >
                {n}
              </button>
            ))}
          </div>
          <span className="font-satoshi text-sm text-[#E8E4D9]/55">{verdict}</span>
        </div>
      </fieldset>

      <div className="grid gap-9 sm:grid-cols-2">
        <div>
          <label htmlFor="review-name" className={label}>Name</label>
          <input id="review-name" className={field} placeholder="e.g. Dan Hughes" value={name} onChange={(e) => setName(e.target.value)} maxLength={100} />
        </div>
        <div>
          <label htmlFor="review-company" className={label}>Business</label>
          <input id="review-company" className={field} placeholder="e.g. Hughes Plumbing, Gateshead" value={company} onChange={(e) => setCompany(e.target.value)} maxLength={100} />
        </div>
      </div>

      <div>
        <label htmlFor="review-text" className={label}>How did it go?</label>
        <textarea id="review-text" className={`${field} resize-none`} placeholder="What was the process like, and what's changed since the site went live?" value={text} onChange={(e) => setText(e.target.value)} rows={3} maxLength={500} />
        <p className="mt-2 text-right font-satoshi text-xs text-[#E8E4D9]/30">{text.length}/500</p>
      </div>

      <div className="flex flex-wrap items-center gap-5">
        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-full bg-[#E8E4D9] px-7 py-3.5 font-satoshi text-sm font-semibold text-[#06080C] transition-transform hover:-translate-y-0.5 disabled:opacity-50"
        >
          {isSubmitting ? "Sending…" : "Post my review"}
        </button>
        <p className="font-satoshi text-xs text-[#E8E4D9]/40">Reviews are checked before they go live. Name and business are optional.</p>
      </div>
    </form>
  );
};

export default ReviewForm;
