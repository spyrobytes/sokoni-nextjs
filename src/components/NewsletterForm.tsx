'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { newsletterFormSchema, type NewsletterFormData } from '@/lib/validation/schemas';
import { submitNewsletterForm } from '@/lib/firebase/firestore';

export default function NewsletterForm() {
  const [submitStatus, setSubmitStatus] = useState<{ type: 'success' | 'error' | null; message: string }>({
    type: null,
    message: '',
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<NewsletterFormData>({
    resolver: zodResolver(newsletterFormSchema),
  });

  const onSubmit = async (data: NewsletterFormData) => {
    try {
      const result = await submitNewsletterForm(data);

      if (result.success) {
        setSubmitStatus({
          type: 'success',
          message: 'Thanks for subscribing to our newsletter.',
        });
        reset();

        // Clear success message after 3 seconds
        setTimeout(() => {
          setSubmitStatus({ type: null, message: '' });
        }, 3000);
      } else {
        setSubmitStatus({
          type: 'error',
          message: result.error || 'Server error in sending your form.',
        });
      }
    } catch (error) {
      setSubmitStatus({
        type: 'error',
        message: 'An unexpected error occurred.',
      });
    }
  };

  return (
    <div className="form-subscribe-news">
      <div className="form-title">
        <h3>Stay In Touch</h3>
      </div>
      <div className="subtitle">Subscribe to our Newsletter</div>

      {/* Error/Success Message */}
      {submitStatus.type && (
        <div
          id="error_message"
          style={{
            padding: '10px',
            backgroundColor: submitStatus.type === 'success' ? 'green' : '#fe8b8e',
            color: 'white',
            marginBottom: '1rem',
            borderRadius: '4px',
          }}
        >
          {submitStatus.message}
        </div>
      )}

      <form noValidate onSubmit={handleSubmit(onSubmit)}>
        <div className="input-container input-col-1">
          <input
            id="firstname"
            className="input"
            type="text"
            placeholder=" "
            {...register('firstName')}
          />
          <div className="float-up"></div>
          <label htmlFor="firstname" className="placeholder">
            First name
          </label>
          {errors.firstName && (
            <span className="text-red-500 text-sm">{errors.firstName.message}</span>
          )}
        </div>

        <div className="input-container input-col-2">
          <input
            id="lastname"
            className="input"
            type="text"
            placeholder=" "
            {...register('lastName')}
          />
          <div className="float-up"></div>
          <label htmlFor="lastname" className="placeholder">
            Last name
          </label>
          {errors.lastName && (
            <span className="text-red-500 text-sm">{errors.lastName.message}</span>
          )}
        </div>

        <div className="input-container input-col-2">
          <input
            id="email"
            className="input"
            type="text"
            placeholder=" "
            {...register('email')}
          />
          <div className="float-up float-short"></div>
          <label htmlFor="email" className="placeholder">
            Email
          </label>
          {errors.email && (
            <span className="text-red-500 text-sm">{errors.email.message}</span>
          )}
        </div>

        <button
          type="submit"
          className="submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Submitting...' : 'Submit'}
        </button>
      </form>
    </div>
  );
}
