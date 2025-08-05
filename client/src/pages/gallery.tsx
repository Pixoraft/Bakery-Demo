import { useState } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { GALLERY_IMAGES } from "@/lib/constants";

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <div className="pt-24 pb-20 bg-[hsl(var(--warm-cream))]" data-testid="gallery-page">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="font-playfair text-4xl md:text-5xl font-bold text-[hsl(var(--rich-brown))] mb-4">
            Our Gallery
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Take a visual journey through our delicious creations and see why customers keep coming back
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {GALLERY_IMAGES.map((image, index) => (
            <div 
              key={index} 
              className="group relative overflow-hidden rounded-xl cursor-pointer"
              onClick={() => setSelectedImage(image)}
              data-testid={`gallery-image-${index}`}
            >
              <img 
                src={image} 
                alt={`Gallery image ${index + 1}`}
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-300 flex items-center justify-center">
                <div className="text-white text-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  🔍
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Dialog */}
        <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
          <DialogContent className="max-w-4xl p-0">
            {selectedImage && (
              <img 
                src={selectedImage} 
                alt="Gallery image enlarged"
                className="w-full h-auto rounded-lg"
                data-testid="gallery-lightbox-image"
              />
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
