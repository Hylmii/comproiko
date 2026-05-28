'use client';

import { useContactForm } from '../../hooks/useContactForm';

/**
 * Contact form with built-in state management, submission handling, and feedback.
 * Uses the useContactForm hook for all logic.
 */
export default function ContactForm() {
  const { formData, handleChange, handleSubmit, isSubmitting, isSuccess, error } = useContactForm();

  return (
    <div className="bg-zinc-900/50 backdrop-blur-sm border border-zinc-800 p-6 sm:p-8">
      <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
        {/* Name */}
        <div>
          <label htmlFor="name" className="block text-white mb-2 uppercase tracking-wider text-xs sm:text-sm">
            Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full px-3 sm:px-4 py-2 sm:py-3 bg-black/50 border border-zinc-700 focus:border-blue-500 text-white focus:outline-none transition-colors text-sm sm:text-base"
          />
        </div>

        {/* Email */}
        <div>
          <label htmlFor="email" className="block text-white mb-2 uppercase tracking-wider text-xs sm:text-sm">
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-3 sm:px-4 py-2 sm:py-3 bg-black/50 border border-zinc-700 focus:border-blue-500 text-white focus:outline-none transition-colors text-sm sm:text-base"
          />
        </div>

        {/* Subject */}
        <div>
          <label htmlFor="subject" className="block text-white mb-2 uppercase tracking-wider text-xs sm:text-sm">
            Subject
          </label>
          <select
            id="subject"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            required
            className="w-full px-3 sm:px-4 py-2 sm:py-3 pr-10 bg-black/50 border border-zinc-700 focus:border-blue-500 text-white focus:outline-none transition-colors text-sm sm:text-base appearance-none bg-[url('data:image/svg+xml;charset=UTF-8,%3csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2212%22%20height%3D%2212%22%20viewBox%3D%220%200%2012%2012%22%3E%3cpath%20fill%3D%22%23ffffff%22%20d%3D%22M10.293%203.293L6%207.586%201.707%203.293A1%201%200%2000.293%204.707l5%205a1%201%200%20001.414%200l5-5a1%201%200%2010-1.414-1.414z%22%2F%3E%3c%2Fsvg%3E')] bg-[length:12px] bg-[right_12px_center] bg-no-repeat"
          >
            <option value="">Select a subject</option>
            <option value="project">New Project</option>
            <option value="partnership">Partnership</option>
            <option value="general">General Inquiry</option>
          </select>
        </div>

        {/* Message */}
        <div>
          <label htmlFor="message" className="block text-white mb-2 uppercase tracking-wider text-xs sm:text-sm">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            rows={5}
            className="w-full px-3 sm:px-4 py-2 sm:py-3 bg-black/50 border border-zinc-700 focus:border-blue-500 text-white focus:outline-none transition-colors resize-none text-sm sm:text-base"
          />
        </div>

        {/* Error message */}
        {error && (
          <div className="text-red-400 text-sm bg-red-500/10 border border-red-500/30 px-4 py-2">
            {error}
          </div>
        )}

        {/* Success message */}
        {isSuccess && (
          <div className="text-green-400 text-sm bg-green-500/10 border border-green-500/30 px-4 py-2">
            Message sent successfully! We&apos;ll get back to you soon.
          </div>
        )}

        {/* Submit */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full px-6 sm:px-8 py-3 sm:py-4 bg-blue-500 text-white uppercase tracking-wider sm:tracking-widest text-sm sm:text-base font-light hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? 'Sending...' : 'Send Message'}
        </button>
      </form>
    </div>
  );
}
