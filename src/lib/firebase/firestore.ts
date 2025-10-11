import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from './config';

// Newsletter form submission type
export interface NewsletterFormData {
  firstName: string;
  lastName: string;
  email: string;
}

// Submit newsletter form to Firestore
export async function submitNewsletterForm(data: NewsletterFormData): Promise<{ success: boolean; error?: string }> {
  try {
    // Validate data
    if (!data.firstName || !data.lastName || !data.email) {
      return { success: false, error: 'All fields are required' };
    }

    // Add document to contact-form collection
    const docRef = await addDoc(collection(db, 'contact-form'), {
      fname: data.firstName,
      lname: data.lastName,
      email: data.email,
      timestamp: serverTimestamp(),
    });

    console.log('Newsletter form submitted with ID:', docRef.id);
    return { success: true };
  } catch (error) {
    console.error('Error submitting newsletter form:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Server error in sending your form.'
    };
  }
}
