import { useState } from 'react';
import Input from '../components/Input.jsx';
import Select from '../components/Select.jsx';
import Button from '../components/Button.jsx';
import { useSignup } from '../hooks/useSignup.js';
import { validateProfile, hasErrors } from '../utils/validation.js';
import { PRONOUN_OPTIONS } from '../data/locations.js';

export default function Step3Profile({ onNext, onBack }) {
  const { firstName, lastName, age, pronouns, updateFields, errors, setErrors, clearError } = useSignup();

  const [form, setForm] = useState({ firstName, lastName, age, pronouns });

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) clearError(field);
  };

  const handleBlurField = (field) => () => {
    const fieldErrors = validateProfile(form);
    setErrors({ [field]: fieldErrors[field] });
  };

  const handleContinue = (e) => {
    e.preventDefault();
    const fieldErrors = validateProfile(form);
    setErrors(fieldErrors);
    if (hasErrors(fieldErrors)) return;

    updateFields(form);
    onNext();
  };

  return (
    <>
      <h2 className="wizard-heading">Tell us about you</h2>
      <p className="wizard-subtext">This helps us personalize your profile.</p>

      <form className="wizard-form" onSubmit={handleContinue} noValidate>
        <div className="field-row">
          <Input
            id="firstName"
            label="First name"
            placeholder="Jordan"
            value={form.firstName}
            onChange={handleChange('firstName')}
            onBlur={handleBlurField('firstName')}
            error={errors.firstName}
            maxLength={40}
            autoFocus
          />
          <Input
            id="lastName"
            label="Last name"
            placeholder="Lee"
            value={form.lastName}
            onChange={handleChange('lastName')}
            onBlur={handleBlurField('lastName')}
            error={errors.lastName}
            maxLength={40}
          />
        </div>

        <Input
          id="age"
          label="Age"
          type="text"
          inputMode="numeric"
          placeholder="21"
          value={form.age}
          onChange={handleChange('age')}
          onBlur={handleBlurField('age')}
          error={errors.age}
          hint={!errors.age ? 'You must be 18 or older to sign up.' : undefined}
          maxLength={3}
        />

        <Select
          id="pronouns"
          label="Pronouns"
          value={form.pronouns}
          onChange={handleChange('pronouns')}
          onBlur={handleBlurField('pronouns')}
          error={errors.pronouns}
          options={PRONOUN_OPTIONS}
          placeholder="Select your pronouns"
        />

        <div className="wizard-actions">
          <Button type="submit">Continue</Button>
          <Button variant="secondary" onClick={onBack} type="button">
            Back
          </Button>
        </div>
      </form>
    </>
  );
}
