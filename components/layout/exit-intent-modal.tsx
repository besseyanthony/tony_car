"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Tag } from "lucide-react";
import { newsletterSchema } from "@/lib/validations/booking";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function ExitIntentModal() {
  const [open, setOpen] = useState(false);
  const [shown, setShown] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitSuccessful },
  } = useForm<{ email: string }>({
    resolver: zodResolver(newsletterSchema),
  });

  useEffect(() => {
    if (shown) return;

    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && window.innerWidth >= 1024) {
        setOpen(true);
        setShown(true);
      }
    };

    document.addEventListener("mouseleave", handleMouseLeave);
    return () => document.removeEventListener("mouseleave", handleMouseLeave);
  }, [shown]);

  const onSubmit = () => {
    setTimeout(() => setOpen(false), 2000);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent>
        <DialogHeader>
          <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/10">
            <Tag className="h-6 w-6 text-accent" />
          </div>
          <DialogTitle className="text-center">
            Get 10% off your first rental
          </DialogTitle>
          <DialogDescription className="text-center">
            Join our newsletter for exclusive deals. We&apos;ll never share your info.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input
            {...register("email")}
            type="email"
            placeholder="Enter your email"
            aria-label="Email address"
          />
          {errors.email && (
            <p className="text-xs text-red-500" role="alert">
              {errors.email.message}
            </p>
          )}
          {isSubmitSuccessful ? (
            <p className="text-center text-sm text-emerald-600">
              Check your email for your discount code!
            </p>
          ) : (
            <Button type="submit" className="w-full">
              Claim My Discount
            </Button>
          )}
        </form>
      </DialogContent>
    </Dialog>
  );
}
