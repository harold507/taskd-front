"use client";

import { SelectionNotification } from "features/selection";

export default function SelectionPage() {
  const handleAccept = () => {
    alert("Vous avez accepté la sélection.");
  };

  const handleCancel = () => {
    alert("Vous avez annulé la sélection.");
  };

  return (
    <SelectionNotification
      imageSrc="/images/medaille-felicitation.png"
      onAccept={handleAccept}
      onCancel={handleCancel}
    />
  );
}