import { Card, CardContent } from "@/components/ui/card";
import { BUSINESS_INFO } from "@/lib/constants";

export default function About() {
  const stats = [
    { number: "50+", label: "Years of Excellence" },
    { number: "942+", label: "Happy Customers" },
    { number: "248+", label: "Photo Reviews" },
    { number: "4.2★", label: "Customer Rating" },
  ];

  return (
    <div className="pt-24 pb-20" data-testid="about-page">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="font-playfair text-4xl md:text-5xl font-bold text-[hsl(var(--rich-brown))] mb-6">
                Our Story
              </h1>
              <p className="text-lg text-gray-700 mb-6">
                For generations, Kaypee Bakery has been a cornerstone of Jalandhar's culinary landscape. 
                What started as a small family bakery in Rasta Mohalla has grown into the city's most 
                beloved destination for fresh, artisan-quality baked goods.
              </p>
              <p className="text-lg text-gray-700 mb-6">
                Our commitment to traditional recipes, combined with modern hygiene standards and the finest 
                ingredients, has earned us the trust of thousands of families. From our famous Bun Maska that 
                has been perfected over decades to our custom celebration cakes that mark life's special moments.
              </p>
              <div className="grid grid-cols-2 gap-6 mb-8">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center" data-testid={`stat-${index}`}>
                    <div className="text-3xl font-bold text-[hsl(var(--accent))] mb-2">
                      {stat.number}
                    </div>
                    <div className="text-gray-600">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-6">
              <img 
                src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                alt="Baker at work" 
                className="w-full h-80 object-cover rounded-2xl shadow-lg"
                data-testid="about-main-image"
              />
              
              <div className="grid grid-cols-3 gap-4">
                <img 
                  src="https://images.unsplash.com/photo-1549931319-a545dcf3bc73?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300" 
                  alt="Fresh bread" 
                  className="w-full h-24 object-cover rounded-xl"
                />
                <img 
                  src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300" 
                  alt="Cake decoration" 
                  className="w-full h-24 object-cover rounded-xl"
                />
                <img 
                  src="https://images.unsplash.com/photo-1571091718767-18b5b1457add?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300" 
                  alt="Baking ingredients" 
                  className="w-full h-24 object-cover rounded-xl"
                />
              </div>
            </div>
          </div>

          {/* Our Values Section */}
          <div className="mt-20">
            <h2 className="font-playfair text-3xl md:text-4xl font-bold text-[hsl(var(--rich-brown))] text-center mb-12">
              Our Values
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <Card className="text-center">
                <CardContent className="p-6">
                  <div className="text-4xl mb-4">🍞</div>
                  <h3 className="font-playfair text-xl font-semibold text-[hsl(var(--rich-brown))] mb-3">
                    Fresh Daily
                  </h3>
                  <p className="text-gray-600">
                    Every item is baked fresh daily using traditional methods and the finest ingredients.
                  </p>
                </CardContent>
              </Card>
              
              <Card className="text-center">
                <CardContent className="p-6">
                  <div className="text-4xl mb-4">❤️</div>
                  <h3 className="font-playfair text-xl font-semibold text-[hsl(var(--rich-brown))] mb-3">
                    Made with Love
                  </h3>
                  <p className="text-gray-600">
                    Our passionate bakers put their heart into every creation, ensuring exceptional taste.
                  </p>
                </CardContent>
              </Card>
              
              <Card className="text-center">
                <CardContent className="p-6">
                  <div className="text-4xl mb-4">🏆</div>
                  <h3 className="font-playfair text-xl font-semibold text-[hsl(var(--rich-brown))] mb-3">
                    Quality First
                  </h3>
                  <p className="text-gray-600">
                    We maintain the highest standards of hygiene and quality in all our products.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
