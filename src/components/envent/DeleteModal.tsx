import { Box, Button, Modal, Stack, Typography } from "@mui/material";
import type { ReactNode } from "react";
import WarningImage from "../../assets/images/deleteWarningIcon.png"

interface DeleteModalProps {
  open: boolean;
  handleClose: () => void;
  title: string;
  body: ReactNode;
  handleDelete: () => void;
  isLoading: boolean;
}

const modalStyle = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 400,
  bgcolor: "background.paper",
  boxShadow: 24,
  p: 4,
  borderRadius: 2,
};

const DeleteModal = ({
  open,
  handleClose,
  title,
  body,
  handleDelete,
  isLoading,
}: DeleteModalProps) => {
  return (
    <Modal
      open={open}
      onClose={handleClose}
      aria-labelledby="delete-modal-title"
      aria-describedby="delete-modal-description"
    >
      <Box sx={modalStyle}>
        <Box display={"flex"} flexDirection={"column"} alignItems={"center"}>
          <img
            src={WarningImage}
            alt="Warning Icon"
            width={50}
            height={50}
          />
          <Typography
            id="delete-modal-title"
            variant="h5"
            fontWeight={"bold"}
            color="error"
          >
            {title}
          </Typography>
        </Box>

        <Typography id="delete-modal-description" sx={{ mt: 2 }}>
          {body}
        </Typography>
        <Stack
          direction={"row"}
          spacing={2}
          justifyContent={"flex-end"}
          sx={{ mt: 4 }}
        >
          <Button
            variant="contained"
            color="info"
            sx={{ textTransform: "none" }}
            onClick={handleClose}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            color="error"
            sx={{ textTransform: "none" }}
            onClick={handleDelete}
            disabled={isLoading}
          >
            {isLoading ? "Deleting..." : "Delete"}
          </Button>
        </Stack>
      </Box>
    </Modal>
  );
};

export default DeleteModal;