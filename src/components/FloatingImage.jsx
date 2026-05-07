import { forwardRef } from "react";

const FloatingImage = forwardRef((props, ref) => {
  return (
    <img
      ref={ref}
      className="
        fixed
        top-0
        left-0
        w-60
        h-40
        object-cover
        rounded-2xl
        pointer-events-none
        opacity-0
        scale-75
        blur-sm
        z-[999]
        shadow-2xl
      "
      alt=""
    />
  );
});

export default FloatingImage;