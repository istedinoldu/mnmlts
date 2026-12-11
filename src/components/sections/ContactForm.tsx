"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { CONTACT } from "@/lib/constants";

const contactSchema = z.object({
  name: z.string().min(2, "İsim en az 2 karakter olmalı"),
  surname: z.string().min(2, "Soyisim en az 2 karakter olmalı"),
  email: z.string().email("Geçerli bir e-posta girin"),
  message: z.string().min(10, "Mesaj en az 10 karakter olmalı"),
});

type ContactFormData = z.infer<typeof contactSchema>;

export function ContactForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = (data: ContactFormData) => {
    // Form submission logic would go here
    alert(
      `Teşekkürler ${data.name} ${data.surname}! Mesajınız alınmıştır. En kısa sürede size dönüş yapacağız.`
    );
  };

  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12">
        <div className="space-y-8">
          <div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              İletişime Geçin
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Mini Melts hakkında tüm sorularınız için bizimle iletişime geçebilirsiniz.
            </p>
          </div>

          <div className="space-y-6">
            {[
              {
                icon: MapPin,
                title: "Adres",
                text: CONTACT.address,
              },
              {
                icon: Phone,
                title: "Telefon",
                text: `${CONTACT.phone1} / ${CONTACT.phone2}`,
              },
              {
                icon: Mail,
                title: "E-posta",
                text: CONTACT.email,
                href: `mailto:${CONTACT.email}`,
              },
            ].map((item, idx) => (
              <div key={idx} className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center flex-shrink-0 shadow-lg shadow-brand-mini-600/30">
                  <item.icon size={24} className="text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-foreground">{item.title}</h4>
                  {item.href ? (
                    <a href={item.href} className="text-primary hover:underline">
                      {item.text}
                    </a>
                  ) : (
                    <p className="text-muted-foreground">{item.text}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-border/50">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">
                  İsim *
                </label>
                <Input
                  {...register("name")}
                  placeholder="İsminiz"
                  className="error:border-destructive/50"
                />
                {errors.name && (
                  <p className="text-sm text-destructive">{errors.name.message}</p>
                )}
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">
                  Soyisim *
                </label>
                <Input
                  {...register("surname")}
                  placeholder="Soyisminiz"
                  className="error:border-destructive/50"
                />
                {errors.surname && (
                  <p className="text-sm text-destructive">{errors.surname.message}</p>
                )}
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                E-posta *
              </label>
              <Input
                {...register("email")}
                type="email"
                placeholder="email@ornek.com"
                className="error:border-destructive/50"
              />
              {errors.email && (
                <p className="text-sm text-destructive">{errors.email.message}</p>
              )}
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                Mesajınız *
              </label>
              <textarea
                {...register("message")}
                placeholder="Mesajınızı buraya yazın..."
                rows={5}
                className="block w-full rounded-xl border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 error:border-destructive/50"
              />
              {errors.message && (
                <p className="text-sm text-destructive">{errors.message.message}</p>
              )}
            </div>
            <Button type="submit" size="lg" className="w-full">
              <Send size={20} className="mr-2" />
              Mesajı Gönder
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}