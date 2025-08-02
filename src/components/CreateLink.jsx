// @TODO - remove unused vars
/* eslint-disable no-unused-vars */
import React, { useState } from 'react';
import { Routes, Route, useNavigate, Link } from 'react-router-dom';
import { Modal, CardMedia, Avatar, IconButton, Button, MenuItem } from '@mui/material';
import { AddLink, Logout, Person2, Share } from '@mui/icons-material';
import MenuIcon from '@mui/icons-material/Menu';
import { ModalDialog } from '@mui/joy';
import './Navbar.css';

function CreateLink() {
  const [isOpen, setIsOpen] = useState(false);
  const [auth, setAuth] = useState(true);
  const navigate = useNavigate();

  const handleChange = (event) => {
    setAuth(event.target.checked);
  };

  const handleMenu = (event) => {
    // @TODO - This doesn't exist
    // setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setIsOpen(false);
  };
  return (
    <>
      <Modal open={isOpen} onClose={handleClose}>
        <ModalDialog>
          <h4>Test</h4>
        </ModalDialog>
      </Modal>
      <Button onClick={() => setIsOpen(true)}>
        <AddLink /> Add Link
      </Button>
    </>
  );
}

export default CreateLink;
