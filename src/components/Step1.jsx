import React from "react";

const Step1 = ({ data, onChange, errors }) => {
  return (
    <>
      <input
        name="name"
        placeholder="Name"
        value={data.name}
        onChange={onChange}
      />
      {errors.name && <p style={{color:"red"}}>{errors.name}</p>}
    </>
  );
};

export default Step1;
