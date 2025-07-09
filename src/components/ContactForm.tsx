import { useContactForm } from "@/lib/api";

export default function ContactForm() {
  const { submitForm, isSubmitting, status } = useContactForm();
  // Form JSX here
}
