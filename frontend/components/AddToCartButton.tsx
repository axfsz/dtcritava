"use client";

export default function AddToCartButton({
  label
}: {
  label: string;
}) {
  const handleClick = () => {
    if (window.fbq) {
      window.fbq("track", "AddToCart");
    }
    if (window.ttq) {
      window.ttq.track("AddToCart");
    }
  };

  return (
    <button className="button secondary" onClick={handleClick}>
      {label}
    </button>
  );
}
