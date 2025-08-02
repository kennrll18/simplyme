// @TODO - remove unused vars
/* eslint-disable no-unused-vars */
import React, { useState } from 'react';
import { Routes, Route, useNavigate, Link } from 'react-router-dom';
import { Card, CardMedia, Avatar, IconButton, Button, MenuItem } from '@mui/material';
import { AddLink, Logout, Person2, Share } from '@mui/icons-material';
import MenuIcon from '@mui/icons-material/Menu';
import './Navbar.css';

function CreateSocialLink() {
  const [anchorEl, setAnchorEl] = useState(null);
  const [auth, setAuth] = useState(true);
  const navigate = useNavigate();

  const handleChange = (event) => {
    setAuth(event.target.checked);
  };

  const handleMenu = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    navigate('/profile');
    setAnchorEl(null);
  };
  return (
    <Button>
      <AddLink /> Add Social Media
    </Button>
  );
}

export default CreateSocialLink;
