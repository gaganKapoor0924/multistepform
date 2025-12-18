import React from "react";

function StepperIndicator({ step }) {
  return (
    <div style={{ marginBottom: "20px" }}>
      <strong>Step {step} of 3</strong>
    </div>
  );
}

export default StepperIndicator;
