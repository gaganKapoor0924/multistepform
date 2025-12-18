import React from "react";

const Step3 = ({ data }) => {
  return (
    <>
      <h4>Review Detail</h4>
      <p>Name:{data.name}</p>
      <p>Email:{data.email}</p>
      <p>Age:{data.age}</p>
    </>
  );
};

export default Step3;
