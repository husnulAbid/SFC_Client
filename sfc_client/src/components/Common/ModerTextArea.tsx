import React, { useState, FC, ChangeEvent, FocusEvent } from 'react';
import '../../assets/css/ModerTextArea.css'; // Import the CSS file for styling


interface ModernTextAreaProps {
  label?: string;
  placeholder?: string;
  onChange?: (value: string) => void;
}

const ModernTextArea: FC<ModernTextAreaProps> = ({ label, placeholder, onChange }) => {
  const [value, setValue] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  const handleInputChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    setValue(e.target.value);
    if (onChange) {
      onChange(e.target.value);
    }
  };

  const handleFocus = (e: FocusEvent<HTMLTextAreaElement>) => {
    setIsFocused(true);
  };

  const handleBlur = (e: FocusEvent<HTMLTextAreaElement>) => {
    setIsFocused(false);
  };

  return (
    <div className={`textarea-container ${isFocused ? 'focused' : ''}`}>
      {label && <label className="textarea-label">{label}</label>}
      <textarea
        value={value}
        placeholder={placeholder}
        onChange={handleInputChange}
        onFocus={handleFocus}
        onBlur={handleBlur}
        className="textarea-field"
      />
    </div>
  );
};

export default ModernTextArea;
