// @TODO - remove unused vars
/* eslint-disable no-unused-vars */
import React from 'react';
import Grid from '@mui/material/Grid';
import Avatar from '@mui/material/Avatar';
import './UploadPhoto.css';
import { Edit } from '@mui/icons-material';

function ImageUploadCard() {
  const handleUploadClick = (event) => {
    // var file = event.target.files[0];
    // const reader = new FileReader();
    // var url = reader.readAsDataURL(file);
    // reader.onloadend = function(e) {
    //   this.setState({
    //     selectedFile: [reader.result]
    //   });
    // }.bind(this);
    // console.log(url); // Would see a path?
    // this.setState({
    //   mainState: "uploaded",
    //   selectedFile: event.target.files[0],
    //   imageUploaded: 1
    // });
  };
  return (
    <Grid style={{ paddingRight: '5px' }} container>
      <Grid item className="uploadWrapper">
        <img className="img" src="./vite.svg" alt="the vite upload icon" />
        <label htmlFor="contained-button-file" className="labelWrapper">
          <Edit className="editButton" />
          <input
            accept="image/*"
            className="input"
            id="contained-button-file"
            multiple
            type="file"
            onChange={handleUploadClick}
          />
        </label>
      </Grid>
    </Grid>
  );
}

export default ImageUploadCard;
