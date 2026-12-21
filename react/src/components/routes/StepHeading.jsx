import { useEffect, useRef } from 'react';

// The <h2> at the top of each step. When the user moves to a new step,
// focus jumps here so keyboard and screen reader users know the content changed.
export default function StepHeading({ children, moveFocus }) {
  const headingRef = useRef(null);

  useEffect(() => {
    if (moveFocus) {
      headingRef.current.focus();
    }
  }, [moveFocus]);

  return <h2 ref={headingRef} tabIndex={-1}>{children}</h2>;
}
