'use client';

import { useId, useState } from 'react';

import { Button } from '@/ui/Button/Button';
import { Check } from '@/ui/Check/Check';
import { Input } from '@/ui/Input/Input';
import { Textarea } from '@/ui/Textarea/Textarea';

import type { FormEvent } from 'react';

import styles from './ContactForm.module.css';

export const ContactForm = () => {
  const formId = useId();
  const [hasAttemptedSubmit, setHasAttemptedSubmit] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setHasAttemptedSubmit(true);
  };

  return (
    <form
      aria-labelledby={`${formId}-title`}
      className={`mt-5 rounded-5 p-4 p-md-5 ${styles.form}`}
      onSubmit={handleSubmit}
    >
      <h2 className={styles.title} id={`${formId}-title`}>
        Stay Connected With Us
      </h2>

      <div className='row gx-4'>
        <div className='col-12 col-md-6'>
          <Input
            autoComplete='name'
            label='Your Name'
            name='name'
            placeholder='Your name'
            required
          />
        </div>
        <div className='col-12 col-md-6'>
          <Input
            autoComplete='email'
            label='Your Email'
            name='email'
            placeholder='Your email'
            required
            type='email'
          />
        </div>
        <div className='col-12 col-md-6'>
          <Input
            autoComplete='tel'
            label='Your Number'
            name='phone'
            placeholder='Phone number'
            type='tel'
          />
        </div>
        <div className='col-12 col-md-6'>
          <Input label='Subject' name='subject' placeholder='Subject' required />
        </div>
        <div className='col-12'>
          <Textarea
            id={`${formId}-message`}
            label='Message'
            name='message'
            placeholder='Your message'
            required
            isResizable={false}
            rows={5}
          />
        </div>
      </div>

      <div className='form-check my-3'>
        <Check
          id={`${formId}-privacy`}
          label='I agree to the privacy policy *'
          name='privacyConsent'
          required
        />
      </div>

      <Button type='submit'>Submit Message</Button>

      {hasAttemptedSubmit && (
        <p className='mt-3 mb-0' role='status'>
          Online submission is currently unavailable. Please email{' '}
          <a href='mailto:jmf@jinishian.am'>jmf@jinishian.am</a>.
        </p>
      )}
    </form>
  );
};
