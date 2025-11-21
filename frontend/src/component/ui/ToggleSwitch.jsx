import React from 'react';
import PropTypes from 'prop-types';

const ToggleSwitch = ({ isOn, handleToggle, isLoading = false }) => {
  const containerClasses = `w-14 h-8 flex items-center rounded-full p-1 cursor-pointer transition-colors duration-300 ${
    isOn ? 'bg-green-500' : 'bg-gray-300'
  } ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`;

  const knobClasses = `bg-white w-6 h-6 rounded-full shadow-md transform transition-transform duration-300 ${
    isOn ? 'translate-x-6' : 'translate-x-0'
  } ${isLoading ? 'animate-pulse' : ''}`;

  return (
    <div
      className={containerClasses}
      onClick={!isLoading ? handleToggle : undefined} // disable click while loading
    >
      <div className={knobClasses} />
    </div>
  );
};

ToggleSwitch.propTypes = {
  isOn: PropTypes.bool.isRequired,
  handleToggle: PropTypes.func.isRequired,
  isLoading: PropTypes.bool, // ✅ new prop
};

export default ToggleSwitch;
