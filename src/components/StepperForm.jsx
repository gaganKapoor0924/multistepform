import React, { useState } from "react";
import StepperIndicator from "./StepperIndicator";
import Step1 from "./Step1";
import Step2 from "./Step2";
import Step3 from "./Step3";

const initialData = {
  name: "",
  email: "",
  age: "",
};

const StepperForm = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState(initialData);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleValidate = () => {
    let newErrors = {};

    if (step === 1) {
      if (!formData.name) newErrors.name = "Name is required";
    }
    if (step === 2) {
      if (!formData.email) newErrors.email = "Email is required";
      if (!formData.age) newErrors.age = "Age is required";
      if (formData.age && formData.age < 18) newErrors.age = "Age must be 18+";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (handleValidate()) {
      alert("Form Submitted successfully");
      console.log(formData);
    }
  };

  const nextStep = () => {
    if (handleValidate()) {
      setStep(step + 1);
    }
  };

  const prevStep = () => {
    setStep(step - 1);
  };

  return (
    <div style={{ width: "300px", margin: "40px auto" }}>
      <StepperIndicator step={step} />
      {step === 1 && (
        <Step1 data={formData} onChange={handleChange} errors={errors} />
      )}
      {step === 2 && (
        <Step2 data={formData} onChange={handleChange} errors={errors} />
      )}
      {step === 3 && (
        <Step3 data={formData} onChange={handleChange} errors={errors} />
      )}
      <div style={{ marginTop: "20px" }}>
        {step > 1 && <button onClick={prevStep}>Back</button>}
        {step < 3 && <button onClick={nextStep}>Next</button>}
        {step === 3 && <button onClick={handleSubmit}>Submit</button>}
      </div>
    </div>
  );
};
export default StepperForm;
