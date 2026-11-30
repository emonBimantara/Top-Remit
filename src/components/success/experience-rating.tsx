"use client";

import { useState } from "react";
import { Star } from "lucide-react";

export default function ExperienceRating() {
    const [rating, setRating] = useState(0);
    const [hovered, setHovered] = useState(0);

    return (
        <div className="mt-9 text-center">
            <p className="mb-4 font-bold text-slate-900">
                How was your experience?
            </p>

            <div className="flex items-center justify-center gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                    <button
                        key={star}
                        type="button"
                        aria-label={`Rate ${star} out of 5`}
                        onClick={() => setRating(star)}
                        onMouseEnter={() => setHovered(star)}
                        onMouseLeave={() => setHovered(0)}
                        className="transition-transform hover:scale-110"
                    >
                        <Star
                            className={`h-8 w-8 transition-colors ${
                                star <= (hovered || rating)
                                    ? "fill-amber-400 text-amber-400"
                                    : "fill-slate-300 text-slate-300"
                            }`}
                        />
                    </button>
                ))}
            </div>

            {rating > 0 && (
                <p className="mt-3 text-sm text-slate-600">
                    Thank you for your {rating}-star rating!
                </p>
            )}
        </div>
    );
}
