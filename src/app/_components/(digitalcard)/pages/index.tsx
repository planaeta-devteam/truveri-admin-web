"use client";

import SelectBox from "../../common/selectBox";

const DigitalcardPage = () => {
  return (
    <div>
      <div style={{ height: "200px", backgroundColor: "gray" }} />
      <SelectBox
        options={[
          { id: 1, userName: "가가가", age: 30 },
          { id: 2, userName: "나나나", age: 20 },
        ]}
        labelKey="userName"
        onChange={(option) => console.log("--::", option)}
        width="300px"
      />
    </div>
  );
};

export default DigitalcardPage;
