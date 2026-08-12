'use client';

import { useState } from 'react';
import styles from './ContactForm.module.css';

interface ContactFormProps {
  defaultInquiry?: string;
}

export function ContactForm({ defaultInquiry = 'General Inquiry' }: ContactFormProps) {
  const [formData, setFormData] = useState({
    inquiryType: defaultInquiry,
    name: '',
    email: '',
    message: '',
  });

  const [status, setStatus] = useState<{
    submitting: boolean;
    successMessage: string | null;
    errorMessage: string | null;
  }>({
    submitting: false,
    successMessage: null,
    errorMessage: null,
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus({ submitting: true, successMessage: null, errorMessage: null });

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit inquiry.');
      }

      setStatus({
        submitting: false,
        successMessage: data.message || 'Message sent successfully!',
        errorMessage: null,
      });

      // Reset text fields after success
      setFormData((prev) => ({
        ...prev,
        name: '',
        email: '',
        message: '',
      }));
    } catch (err: any) {
      setStatus({
        submitting: false,
        successMessage: null,
        errorMessage: err.message || 'Something went wrong. Please try again.',
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className={styles.formContainer}>
      {status.successMessage && (
        <div className={styles.alertSuccess}>
          ✓ {status.successMessage}
        </div>
      )}

      {status.errorMessage && (
        <div className={styles.alertError}>
          ⚠️ {status.errorMessage}
        </div>
      )}

      <div className={styles.inputGroup}>
        <label htmlFor="inquiryType" className={styles.label}>Inquiry Type</label>
        <select
          id="inquiryType"
          value={formData.inquiryType}
          onChange={handleChange}
          className={styles.select}
        >
          <option value="Technology Solutions">Technology Solutions</option>
          <option value="School Participation">School Participation</option>
          <option value="Summit Participation">Summit Participation</option>
          <option value="Sponsorship">Sponsorship</option>
          <option value="Partnerships">Partnerships</option>
          <option value="General Inquiry">General Inquiry</option>
        </select>
      </div>

      <div className={styles.inputGroup}>
        <label htmlFor="name" className={styles.label}>Name *</label>
        <input
          type="text"
          id="name"
          required
          value={formData.name}
          onChange={handleChange}
          placeholder="Your full name"
          className={styles.input}
        />
      </div>

      <div className={styles.inputGroup}>
        <label htmlFor="email" className={styles.label}>Email Address *</label>
        <input
          type="email"
          id="email"
          required
          value={formData.email}
          onChange={handleChange}
          placeholder="you@example.com"
          className={styles.input}
        />
      </div>

      <div className={styles.inputGroup}>
        <label htmlFor="message" className={styles.label}>Message *</label>
        <textarea
          id="message"
          rows={5}
          required
          value={formData.message}
          onChange={handleChange}
          placeholder="Tell us about your project, inquiry, or partnership idea..."
          className={styles.textarea}
        ></textarea>
      </div>

      <button
        type="submit"
        disabled={status.submitting}
        className={styles.submitBtn}
      >
        {status.submitting ? 'Sending Message...' : 'Send Message'}
      </button>
    </form>
  );
}
