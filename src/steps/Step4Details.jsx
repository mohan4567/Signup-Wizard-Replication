import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Input from '../components/Input.jsx';
import Select from '../components/Select.jsx';
import Button from '../components/Button.jsx';
import { useSignup } from '../hooks/useSignup.js';
import { validateDetails, hasErrors } from '../utils/validation.js';
import { STATE_OPTIONS, getCityOptions } from '../data/locations.js';
import { clearProgress } from '../utils/storage.js';

export default function Step4Details({ onBack }) {
  const navigate = useNavigate();
  const { state, city, college, additionalDetails, updateFields, errors, setErrors, clearError, loading, setLoading, addToast } = useSignup();

  const [form, setForm] = useState({ state, city, college, additionalDetails });

  const handleStateChange = (e) => {
    const nextState = e.target.value;
    setForm((prev) => ({ ...prev, state: nextState, city: '' }));
    clearError('state');
    clearError('city');
  };

  const handleFieldChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) clearError(field);
  };

  const handleBlurField = (field) => () => {
    const fieldErrors = validateDetails(form);
    setErrors({ [field]: fieldErrors[field] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const fieldErrors = validateDetails(form);
    setErrors(fieldErrors);
    if (hasErrors(fieldErrors)) return;
    if (loading) return;

    setLoading(true);
    updateFields(form);
    // Simulate a short "completing signup" delay for a realistic UX.
    await new Promise((res) => setTimeout(res, 700));
    setLoading(false);

    updateFields({ completed: true, submitted: true });
    clearProgress();
    addToast('Signup completed successfully.', 'success');
    navigate('/success');
  };

  const cityOptions = getCityOptions(form.state);

  return (
    <>
      <h2 className="wizard-heading">Almost there</h2>
      <p className="wizard-subtext">A few more details to complete your profile.</p>

      <form className="wizard-form" onSubmit={handleSubmit} noValidate>
        <div className="field-row">
          <Select
            id="state"
            label="State"
            value={form.state}
            onChange={handleStateChange}
            onBlur={handleBlurField('state')}
            error={errors.state}
            options={STATE_OPTIONS}
            placeholder="Select state"
          />
          <Select
            id="city"
            label="City"
            value={form.city}
            onChange={handleFieldChange('city')}
            onBlur={handleBlurField('city')}
            error={errors.city}
            options={cityOptions}
            placeholder={form.state ? 'Select city' : 'Select a state first'}
            disabled={!form.state}
          />
        </div>

        <Input
          id="college"
          label="College / Institution"
          placeholder="Your college or institution"
          value={form.college}
          onChange={handleFieldChange('college')}
          onBlur={handleBlurField('college')}
          error={errors.college}
          maxLength={80}
        />

        <div className="field">
          <label htmlFor="additionalDetails">Anything else? (optional)</label>
          <input
            id="additionalDetails"
            placeholder="Interests, course, or anything you'd like to add"
            value={form.additionalDetails}
            onChange={handleFieldChange('additionalDetails')}
            maxLength={120}
          />
        </div>

        <div className="wizard-actions">
          <Button type="submit" loading={loading}>
            {loading ? 'Completing signup...' : 'Submit'}
          </Button>
          <Button variant="secondary" onClick={onBack} type="button" disabled={loading}>
            Back
          </Button>
        </div>
      </form>
    </>
  );
}
