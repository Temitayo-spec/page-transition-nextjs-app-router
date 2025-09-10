import { forwardRef } from 'react';

const Logo = forwardRef<SVGSVGElement>((props, ref) => {
  return (
    <svg
      ref={ref}
      width="160"
      height="160"
      viewBox="-4 -4 133 136"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M82.6306 0 C79.8604 5.32092 74.9984 15.6531 72.43 24.0313 C80.497 18.2644 89.0129 13.5149 97.6896 10.449 C93.9825 17.5694 87.0092 32.5146 84.7598 42.5941 C93.0521 37.1488 101.702 32.6834 110.474 29.7215 C105.427 39.0923 95.1513 60.5111 94.4257 71.2193 C83.5883 74.5743 52.906 88.8011 18.5906 118.443 C25.5824 101.301 45.556 73.6638 70.6591 53.0204 C57.6282 59.6057 38.4488 71.4317 17.8355 89.7486 C22.896 76.8262 36.1412 57.0952 53.4438 40.1036 C42.5167 46.1741 28.2058 55.6353 13 69.1471 C20.7367 49.3908 50.4126 11.3841 82.6306 0 Z"
        fill="none"
        stroke="#e3e4d8"
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
});

export default Logo;

Logo.displayName = 'Logo';