import { useQuery } from "@tanstack/react-query";
import { Star, User } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { BUSINESS_INFO } from "@/lib/constants";
import type { Testimonial } from "@shared/schema";

export default function Testimonials() {
  const { data: testimonials, isLoading } = useQuery<Testimonial[]>({
    queryKey: ["/api/testimonials"],
  });

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-5 h-5 ${
          i < rating ? "text-yellow-400 fill-current" : "text-gray-300"
        }`}
      />
    ));
  };

  if (isLoading) {
    return (
      <section className="py-20 bg-[hsl(var(--primary))]">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <p>Loading testimonials...</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-[hsl(var(--primary))]" data-testid="testimonials-section">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-[hsl(var(--rich-brown))] mb-4">
            What Our Customers Say
          </h2>
          <div className="flex justify-center items-center space-x-2 mb-4">
            <div className="flex text-yellow-400 text-2xl">
              {renderStars(Math.floor(BUSINESS_INFO.rating))}
            </div>
            <span className="text-[hsl(var(--rich-brown))] font-bold text-xl" data-testid="overall-rating">
              {BUSINESS_INFO.rating}/5
            </span>
            <span className="text-gray-600" data-testid="total-reviews">
              ({BUSINESS_INFO.totalReviews}+ Reviews)
            </span>
          </div>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials?.map((testimonial) => (
            <Card 
              key={testimonial.id} 
              className="bg-white shadow-lg hover:shadow-xl transition-shadow duration-300"
              data-testid={`testimonial-${testimonial.id}`}
            >
              <CardContent className="p-8">
                <div className="flex text-yellow-400 mb-4">
                  {renderStars(testimonial.rating)}
                </div>
                <p className="text-gray-700 mb-6 italic" data-testid={`review-text-${testimonial.id}`}>
                  "{testimonial.review}"
                </p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-[hsl(var(--accent))] rounded-full flex items-center justify-center text-white font-bold">
                    <User className="w-6 h-6" />
                  </div>
                  <div className="ml-4">
                    <h4 className="font-semibold text-[hsl(var(--rich-brown))]" data-testid={`reviewer-name-${testimonial.id}`}>
                      {testimonial.name}
                    </h4>
                    <p className="text-gray-500 text-sm">Customer</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
