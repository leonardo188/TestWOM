import React from "react";
import CustomModal from "../CustomModal";

type Props = {
  visible: boolean;
  message?: string;
  onClose?: () => void;
};

export default function ErrorModal({ visible, message, onClose }: Props) {
  return (
    <CustomModal
      visible={visible}
      title="Error"
      message={message || "Something went wrong, please try again."}
      rightText="Close"
      onRightPress={onClose}
    />
  );
}
