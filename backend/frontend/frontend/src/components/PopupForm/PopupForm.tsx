import React from "react";

interface PopupFormProps {
  trigger: boolean;
  setTrigger: (value: boolean) => void;
}

const PopupForm: React.FC<PopupFormProps> = ({ trigger, setTrigger }) => {
  return trigger ? (
    <div className="popup">
      <div className="popup-inner">
        <h1>Popup</h1>
        <button onClick={() => setTrigger(false)}>close me</button>
      </div>
    </div>
  ) : null;
};

export default PopupForm;
