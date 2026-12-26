import { useState, useEffect } from 'react';
import { HiStar, HiChatAlt2, HiShieldCheck } from 'react-icons/hi';
import apiClient from '@/lib/apiClient';
import { TESTIMONIALS, TRUST_CREDENTIALS } from '@/lib/constants';

export default function GoogleReviews({ initialReviews = [] }) {
    const fallbackReviews = TESTIMONIALS.map((t) => ({
        id: `verified-${t.id}`,
        author_name: t.name,
        rating: t.rating || 5,
        text: t.text,
        sourceLabel: `${t.location} • Verified Customer`,
    }));

    const [reviews, setReviews] = useState(
        initialReviews.length > 0 ? [...initialReviews, ...initialReviews] : [...fallbackReviews, ...fallbackReviews]
    );
    const [isVerifiedGoogle, setIsVerifiedGoogle] = useState(initialReviews.length > 0);

    useEffect(() => {
        if (initialReviews.length > 0) return;
        let isMounted = true;
        const fetchReviews = async () => {
            try {
                const response = await apiClient.get('/reviews/public');
                if (response.data?.success && Array.isArray(response.data.reviews) && response.data.reviews.length > 0 && isMounted) {
                    setReviews([...response.data.reviews, ...response.data.reviews]);
                    setIsVerifiedGoogle(true);
                }
            } catch (error) {
                console.error('Error fetching reviews:', error);
            }
        };
        fetchReviews();
        return () => { isMounted = false; };
    }, [initialReviews.length]);

    return (
        <section className="section-padding bg-gray-50 overflow-hidden relative">
            <div className="container-custom relative z-10">
                {/* Section Header */}
                <div className="text-center mb-10">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 uppercase tracking-tight">
                        Real Stories from <span className="gradient-text">Our Clients</span>
                    </h2>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        Rated {TRUST_CREDENTIALS.prosGradeRating} stars from {TRUST_CREDENTIALS.prosGradeReviewsCount} ProsGrade reviews and BBB {TRUST_CREDENTIALS.bbbRating} Accredited in Surrey, BC.
                    </p>
                </div>

                {/* Verified Credentials Bar (SSR visible) */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl mx-auto mb-12">
                    <a
                        href={TRUST_CREDENTIALS.bbbUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-white rounded-2xl border border-gray-200 p-4 flex items-center gap-3 shadow-sm hover:shadow-md transition-shadow"
                    >
                        <div className="w-11 h-11 rounded-xl bg-primary-50 text-primary-700 font-extrabold flex items-center justify-center text-lg shrink-0">
                            {TRUST_CREDENTIALS.bbbRating}
                        </div>
                        <div>
                            <p className="font-bold text-gray-900 text-sm">BBB {TRUST_CREDENTIALS.bbbRating} Accredited</p>
                            <p className="text-xs text-gray-600">Accredited since {TRUST_CREDENTIALS.bbbAccreditedSince}</p>
                        </div>
                    </a>

                    <div className="bg-white rounded-2xl border border-gray-200 p-4 flex items-center gap-3 shadow-sm">
                        <div className="w-11 h-11 rounded-xl bg-amber-50 text-amber-600 font-extrabold flex items-center justify-center text-sm shrink-0">
                            {TRUST_CREDENTIALS.prosGradeRating} ★
                        </div>
                        <div>
                            <p className="font-bold text-gray-900 text-sm">ProsGrade {TRUST_CREDENTIALS.prosGradeRating} / 5.0</p>
                            <p className="text-xs text-gray-600">{TRUST_CREDENTIALS.prosGradeReviewsCount} verified homeowner reviews</p>
                        </div>
                    </div>

                    <div className="bg-white rounded-2xl border border-gray-200 p-4 flex items-center gap-3 shadow-sm">
                        <div className="w-11 h-11 rounded-xl bg-primary-50 text-primary-700 flex items-center justify-center shrink-0">
                            <HiShieldCheck className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="font-bold text-gray-900 text-sm">WorkSafeBC &amp; Insured</p>
                            <p className="text-xs text-gray-600">{TRUST_CREDENTIALS.insurance}</p>
                        </div>
                    </div>
                </div>

                {/* GPU-Accelerated CSS Marquee Container */}
                <div className="relative overflow-hidden">
                    <div className="animate-review-marquee flex gap-6 py-4">
                        {reviews.map((review, index) => (
                            <div
                                key={`${review.id || index}-${index}`}
                                className="w-[300px] flex-shrink-0 bg-white p-8 rounded-2xl shadow-lg border border-gray-100 flex flex-col hover:shadow-2xl transition-all duration-300"
                            >
                                <div className="text-primary/10 mb-4">
                                    <HiChatAlt2 size={30} />
                                </div>

                                {/* Stars */}
                                <div className="flex gap-1 mb-4">
                                    {[...Array(review.rating || 5)].map((_, i) => (
                                        <HiStar key={i} className="text-lg text-yellow-400" />
                                    ))}
                                </div>

                                {/* Quote */}
                                <p className="text-gray-700 mb-6 italic text-sm leading-relaxed line-clamp-4 flex-grow">
                                    &ldquo;{review.text}&rdquo;
                                </p>

                                {/* Author */}
                                <div className="flex items-center gap-4 mt-auto border-t border-gray-50 pt-4">
                                    <img
                                        src={review.profile_photo_url || "/assets/roofing-logo.png"}
                                        alt={review.author_name || "Customer Review"}
                                        width={48}
                                        height={48}
                                        loading="lazy"
                                        referrerPolicy="no-referrer"
                                        className="w-12 h-12 rounded-full border-2 border-white shadow-sm object-cover"
                                    />
                                    <div className="min-w-0">
                                        <p className="font-bold text-gray-900 uppercase text-xs tracking-wider truncate">
                                            {review.author_name}
                                        </p>
                                        <p className="text-primary font-semibold text-[10px]">
                                            {review.sourceLabel || (isVerifiedGoogle ? 'Verified Google Review' : 'Verified Client Review')}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Gradient Fade Overlays */}
                    <div className="absolute top-0 left-0 w-24 md:w-32 h-full bg-gradient-to-r from-gray-50 to-transparent z-20 pointer-events-none"></div>
                    <div className="absolute top-0 right-0 w-24 md:w-32 h-full bg-gradient-to-l from-gray-50 to-transparent z-20 pointer-events-none"></div>
                </div>
            </div>

            {/* Background Decoration */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/5 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl pointer-events-none"></div>
        </section>
    );
}
