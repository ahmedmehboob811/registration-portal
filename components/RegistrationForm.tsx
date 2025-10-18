
import React, { useState, FormEvent, ChangeEvent } from 'react';
import { UserData } from '../types';

interface RegistrationFormProps {
  onRegister: (userData: UserData) => void;
}

const RegistrationForm: React.FC<RegistrationFormProps> = ({ onRegister }) => {
  const [formData, setFormData] = useState<UserData>({
    fullName: '',
    cnic: '',
    email: '',
    phone: '',
    address: '',
    program: 'Web and Mobile App Development',
  });
  const [errors, setErrors] = useState<Partial<UserData>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateField = (name: keyof UserData, value: string) => {
    let error = '';
    switch (name) {
      case 'fullName':
        if (!value) error = 'Full Name is required.';
        break;
      case 'cnic':
        if (!/^\d{5}-\d{7}-\d{1}$/.test(value)) error = 'CNIC must be in XXXXX-XXXXXXX-X format.';
        break;
      case 'email':
        if (!/^\S+@\S+\.\S+$/.test(value)) error = 'Invalid email address.';
        break;
      case 'phone':
        if (!/^\d{11}$/.test(value)) error = 'Phone number must be 11 digits.';
        break;
      case 'address':
        if (!value) error = 'Address is required.';
        break;
      default:
        break;
    }
    return error;
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    const error = validateField(name as keyof UserData, value);
    setErrors(prev => ({ ...prev, [name]: error }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const newErrors: Partial<UserData> = {};
    Object.keys(formData).forEach(key => {
        const error = validateField(key as keyof UserData, formData[key as keyof UserData]);
        if (error) {
            newErrors[key as keyof UserData] = error;
        }
    });

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setIsSubmitting(true);
      // Simulate API call
      setTimeout(() => {
        console.log('Form submitted successfully:', formData);
        onRegister(formData);
        setIsSubmitting(false);
      }, 1500);
    }
  };

  const programOptions = [
    'Web and Mobile App Development',
    'Certified Cloud Native & AI Engineer',
    'Graphic Designing & Video Editing',
    'Digital Marketing & SEO',
  ];

  return (
    <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-2xl border border-gray-200">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-primary">Student Registration Form</h2>
        <p className="text-gray-500 mt-2">Fill out the form below to enroll in a program.</p>
      </div>
      <form onSubmit={handleSubmit} noValidate>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {Object.keys(formData).map(key => {
            const fieldKey = key as keyof UserData;
            if (fieldKey !== 'program') {
              return (
                <div key={fieldKey} className={fieldKey === 'address' ? 'md:col-span-2' : ''}>
                  <label htmlFor={fieldKey} className="block text-sm font-medium text-gray-700 capitalize">
                    {fieldKey.replace(/([A-Z])/g, ' $1')}
                  </label>
                  <input
                    type={fieldKey === 'email' ? 'email' : 'text'}
                    id={fieldKey}
                    name={fieldKey}
                    value={formData[fieldKey]}
                    onChange={handleChange}
                    placeholder={
                        fieldKey === 'cnic' ? 'e.g., 42101-1234567-1' :
                        fieldKey === 'phone' ? 'e.g., 03001234567' :
                        `Enter your ${fieldKey.replace(/([A-Z])/g, ' $1').toLowerCase()}`
                    }
                    className={`mt-1 block w-full px-4 py-2 bg-light border ${errors[fieldKey] ? 'border-red-500' : 'border-gray-300'} rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-secondary focus:border-secondary transition duration-150`}
                  />
                  {errors[fieldKey] && <p className="mt-1 text-xs text-red-600">{errors[fieldKey]}</p>}
                </div>
              );
            }
            return null;
          })}
          <div className="md:col-span-2">
             <label htmlFor="program" className="block text-sm font-medium text-gray-700">Program</label>
             <select
                id="program"
                name="program"
                value={formData.program}
                onChange={handleChange}
                className="mt-1 block w-full px-4 py-2 bg-light border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-secondary focus:border-secondary transition duration-150"
             >
                {programOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
             </select>
          </div>
        </div>
        <div className="mt-8">
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-lg font-semibold text-white bg-primary hover:bg-green-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-all duration-300 ease-in-out disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Processing...
              </>
            ) : 'Register & Generate ID Card'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default RegistrationForm;
