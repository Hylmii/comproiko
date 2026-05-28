'use client';

import { useState, useCallback } from 'react';
import type { ContactFormData } from '../types';

const INITIAL_STATE: ContactFormData = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

/**
 * Encapsulates all contact-form logic (state, validation, submission).
 *
 * Usage:
 * ```tsx
 * const { formData, handleChange, handleSubmit, isSubmitting, error } = useContactForm();
 * ```
 */
export function useContactForm() {
  const [formData, setFormData] = useState<ContactFormData>(INITIAL_STATE);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      const { name, value } = e.target;
      setFormData((prev) => ({ ...prev, [name]: value }));
      // Clear previous error when user starts editing
      if (error) setError(null);
      if (isSuccess) setIsSuccess(false);
    },
    [error, isSuccess],
  );

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      setError(null);
      setIsSubmitting(true);

      try {
        // TODO: Replace with actual API call
        console.log('Form submitted:', formData);

        // Simulate network delay for now
        await new Promise((resolve) => setTimeout(resolve, 600));

        setIsSuccess(true);
        setFormData(INITIAL_STATE);
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Something went wrong. Please try again.';
        setError(message);
      } finally {
        setIsSubmitting(false);
      }
    },
    [formData],
  );

  const reset = useCallback(() => {
    setFormData(INITIAL_STATE);
    setError(null);
    setIsSuccess(false);
  }, []);

  return { formData, handleChange, handleSubmit, isSubmitting, isSuccess, error, reset };
}
