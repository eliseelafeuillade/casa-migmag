import React from 'react';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary';
  type?: 'button' | 'submit';
}

const Button: React.FC<ButtonProps> = ({ children, onClick, variant = 'primary', type = 'button' }) => {
  const baseStyle = "px-8 py-3 text-sm tracking-widest uppercase transition-all duration-500 font-sans border font-medium";
  const variants = {
    primary: "border-migmag-gold text-migmag-gold hover:bg-migmag-gold hover:text-migmag-black",
    secondary: "border-migmag-cream text-migmag-cream hover:bg-migmag-cream hover:text-migmag-black"
  };

  return (
    <button type={type} onClick={onClick} className={`${baseStyle} ${variants[variant]}`}>
      {children}
    </button>
  );
};

export default Button;