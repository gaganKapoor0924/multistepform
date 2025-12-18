import React from "react";

const Step2 = ({ data, onChange, errors }) => {
  return (
    <>
      <input
        name="email"
        placeholder="Email"
        value={data.email}
        onChange={onChange}
      />
      {errors.email && <p style={{ color: "red" }}>{errors.email}</p>}

      <input
        name="age"
        placeholder="age"
        value={data.age}
        onChange={onChange}
      />
      {errors.age && <p style={{ color: "red" }}>{errors.age}</p>}
    </>
  );
};

export default Step2;
