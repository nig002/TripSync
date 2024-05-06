import { useState, useEffect } from "react";
import Modal from "@mui/material/Modal";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import { Avatar, TextField } from "@mui/material";
import ProfilePictureModal from "../ProfilePicture/ProfilePicture";
import "./EditProfile.css";

const modalStyle = {
    position: "absolute" as "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: 400,
    bgcolor: "#ffffff",
    boxShadow: 24,
    p: 4,
    borderRadius: 5,
};

const EditProfileModal = ({
    open,
    onClose,
    userProfile,
}: {
    open: boolean;
    onClose: () => void;
    userProfile: any;
}) => {
    const [profilePicture, setProfilePicture] = useState(userProfile.profilePicture);
    const [email, setEmail] = useState(userProfile.email);
    const [username, setUsername] = useState(userProfile.username);
    const [isProfilePictureModalOpen, setProfilePictureModalOpen] = useState(false);

    useEffect(() => {
        setProfilePicture(userProfile.profilePicture);
        setEmail(userProfile.email);
        setUsername(userProfile.username);
    }, [userProfile]);

    const handleSaveChanges = () => {
        // Implement save logic here
        console.log(
            userProfile.profilePicture,
            userProfile.email,
            userProfile.username
        );
        onClose();
    };

    const handleProfilePictureClick = () => {
        setProfilePictureModalOpen(true);
    };

    const handleProfilePictureSelect = (picture: string) => {
        setProfilePicture(picture);
        setProfilePictureModalOpen(false);
    };

    return (
        <>
            <Modal open={open} onClose={onClose}>
                <Box sx={modalStyle}>
                    <Typography
                        variant="h6"
                        component="h2"
                        sx={{ color: "#00458b", textAlign: "center" }}
                    >
                        Edit Profile
                    </Typography>
                    <form className="modal-form">
                        <Avatar
                            className="profile-icon"
                            onClick={handleProfilePictureClick}
                            alt={username}
                            src={profilePicture}
                            sx={{
                                width: 100,
                                height: 100,
                                cursor: "pointer",
                                alignSelf: "center",
                            }}
                        />
                        <TextField
                            type="email"
                            id="email"
                            label="Email"
                            placeholder="Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            fullWidth
                            margin="normal"
                        />
                        <TextField
                            type="text"
                            id="username"
                            label="Username"
                            placeholder="Username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            fullWidth
                            margin="normal"
                        />
                        <Button onClick={handleSaveChanges} variant="contained" color="primary">
                            Save Changes
                        </Button>
                    </form>
                </Box>
            </Modal>
            <ProfilePictureModal
                open={isProfilePictureModalOpen}
                onClose={() => setProfilePictureModalOpen(false)}
                onSelect={handleProfilePictureSelect}
            />
        </>
    );
};

export default EditProfileModal;
