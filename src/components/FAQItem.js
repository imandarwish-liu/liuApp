import React, { useState } from "react";

export default function FAQItem() {
  const [open, setOpen] = useState(false);
  const toggle = () => setOpen(!open);

  return (
    <>
      <button onClick={toggle}>
        {open ? " Hide details <<<< " : " Show details >>>> "} 
      </button>
      <div>
        {open ? (<p>This is a detailed message.</p>): (<></>)}
      </div>
    </>
  );
}

