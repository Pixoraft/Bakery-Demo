import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { insertOrderSchema } from "@shared/schema";
import { MessageCircle, Send } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/constants";
import type { InsertOrder } from "@shared/schema";

const orderFormSchema = insertOrderSchema.extend({
  name: insertOrderSchema.shape.name.min(2, "Name must be at least 2 characters"),
  phone: insertOrderSchema.shape.phone.min(10, "Phone number must be at least 10 digits"),
  orderDetails: insertOrderSchema.shape.orderDetails.min(5, "Please describe your order"),
});

export default function OrderForm() {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const form = useForm<InsertOrder>({
    resolver: zodResolver(orderFormSchema),
    defaultValues: {
      name: "",
      phone: "",
      orderDetails: "",
      occasion: "",
      specialInstructions: "",
      status: "pending",
    },
  });

  const createOrderMutation = useMutation({
    mutationFn: async (data: InsertOrder) => {
      const response = await apiRequest("POST", "/api/orders", data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Order Submitted!",
        description: "Thank you for your order! We will contact you shortly.",
      });
      form.reset();
      queryClient.invalidateQueries({ queryKey: ["/api/orders"] });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to submit order. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertOrder) => {
    createOrderMutation.mutate(data);
  };

  const handleWhatsAppOrder = () => {
    const formData = form.getValues();
    const message = `Hello! I'd like to place an order from ${BUSINESS_INFO.name}:

Name: ${formData.name || 'Not provided'}
Phone: ${formData.phone || 'Not provided'}
Order: ${formData.orderDetails || 'Not specified'}
${formData.occasion ? `Occasion: ${formData.occasion}` : ''}
${formData.specialInstructions ? `Special Instructions: ${formData.specialInstructions}` : ''}

Please confirm availability and total cost. Thank you!`;

    const whatsappUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section id="order-section" className="py-20 bg-[hsl(var(--primary))]" data-testid="order-form-section">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-[hsl(var(--rich-brown))] mb-4">
              Place Your Order
            </h2>
            <p className="text-xl text-gray-600">
              Let us know what delicious treats you'd like, and we'll prepare them fresh for you!
            </p>
          </div>
          
          <Card className="shadow-2xl">
            <CardContent className="p-8 md:p-12">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-[hsl(var(--rich-brown))] font-semibold">
                            Your Name *
                          </FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="Enter your full name" 
                              {...field} 
                              data-testid="input-name"
                              className="border-2 border-gray-200 rounded-xl focus:border-[hsl(var(--accent))]"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-[hsl(var(--rich-brown))] font-semibold">
                            Phone Number *
                          </FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="+91 98765 43210" 
                              {...field} 
                              data-testid="input-phone"
                              className="border-2 border-gray-200 rounded-xl focus:border-[hsl(var(--accent))]"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  
                  <FormField
                    control={form.control}
                    name="orderDetails"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-[hsl(var(--rich-brown))] font-semibold">
                          What would you like to order? *
                        </FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Please describe your order (e.g., 1kg Chocolate Cake, 2 dozen Bun Maska, etc.)"
                            className="border-2 border-gray-200 rounded-xl focus:border-[hsl(var(--accent))] h-32"
                            {...field}
                            data-testid="textarea-order-details"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="occasion"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-[hsl(var(--rich-brown))] font-semibold">
                            Occasion (Optional)
                          </FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value || ""}>
                            <FormControl>
                              <SelectTrigger 
                                className="border-2 border-gray-200 rounded-xl focus:border-[hsl(var(--accent))]"
                                data-testid="select-occasion"
                              >
                                <SelectValue placeholder="Select occasion" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="birthday">Birthday</SelectItem>
                              <SelectItem value="anniversary">Anniversary</SelectItem>
                              <SelectItem value="wedding">Wedding</SelectItem>
                              <SelectItem value="festival">Festival</SelectItem>
                              <SelectItem value="corporate">Corporate Event</SelectItem>
                              <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="deliveryTime"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-[hsl(var(--rich-brown))] font-semibold">
                            Preferred Delivery Time
                          </FormLabel>
                          <FormControl>
                            <Input 
                              type="datetime-local" 
                              className="border-2 border-gray-200 rounded-xl focus:border-[hsl(var(--accent))]"
                              {...field}
                              value={field.value ? new Date(field.value).toISOString().slice(0, 16) : ''}
                              onChange={(e) => field.onChange(e.target.value ? new Date(e.target.value) : null)}
                              data-testid="input-delivery-time"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  
                  <FormField
                    control={form.control}
                    name="specialInstructions"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-[hsl(var(--rich-brown))] font-semibold">
                          Special Instructions (Optional)
                        </FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Any special requirements, decorations, or delivery instructions..."
                            className="border-2 border-gray-200 rounded-xl focus:border-[hsl(var(--accent))] h-24"
                            {...field}
                            value={field.value || ""}
                            data-testid="textarea-special-instructions"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <div className="flex flex-col sm:flex-row gap-4 pt-4">
                    <Button 
                      type="submit" 
                      disabled={createOrderMutation.isPending}
                      className="flex-1 bg-[hsl(var(--accent))] text-white py-4 rounded-xl font-semibold text-lg hover:bg-[hsl(var(--rich-brown))] transition-all duration-300 transform hover:scale-105"
                      data-testid="button-submit-order"
                    >
                      <Send className="mr-2 h-5 w-5" />
                      {createOrderMutation.isPending ? "Sending..." : "Send Order Request"}
                    </Button>
                    <Button 
                      type="button"
                      onClick={handleWhatsAppOrder}
                      className="flex-1 bg-green-500 text-white py-4 rounded-xl font-semibold text-lg hover:bg-green-600 transition-all duration-300"
                      data-testid="button-whatsapp-order"
                    >
                      <MessageCircle className="mr-2 h-5 w-5" />
                      Order via WhatsApp
                    </Button>
                  </div>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}