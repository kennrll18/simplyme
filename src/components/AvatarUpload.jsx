import React, { useState } from 'react';
import PropTypes from 'prop-types';
import AvatarEditor from 'react-avatar-editor';
import { useDropzone } from 'react-dropzone';
import { Box, Button, Container } from '@mui/material';
import { KeyboardArrowLeft } from '@mui/icons-material';
import Puller from './Puller';
import './AvatarUpload.css';

function AvatarUpload({ handleSaveImage, handleClose }) {
  const [image, setImage] = useState(null);
  const [scale, setScale] = useState(1);
  const editorRef = React.useRef(null);

  const { getRootProps, getInputProps } = useDropzone({
    accept: 'image/*',
    onDrop: (acceptedFiles) => {
      const file = acceptedFiles[0];
      setImage(URL.createObjectURL(file));
    },
  });

  const handleSave = async () => {
    if (editorRef.current) {
      const canvas = editorRef.current.getImageScaledToCanvas();
      const img = canvas.toDataURL();
      handleSaveImage(img);
    }
  };

  return (
    <div>
      <Container>
        <Box className="drawer-header">
          <Button color="secondary" size="small" onClick={() => handleClose(false)}>
            <KeyboardArrowLeft />
            Back
          </Button>
          <Box className="header-text">Avatar</Box>
        </Box>
        <Puller onClick={() => handleClose(false)} />
        <div {...getRootProps({ className: 'dropzone' })}>
          <input {...getInputProps()} />
          <p>Drag n drop a file, or click to select an image</p>
        </div>

        {image && (
          <div className="flex-center">
            <AvatarEditor
              ref={editorRef}
              image={image}
              width={200}
              height={200}
              border={50}
              scale={scale}
              borderRadius={100}
            />
          </div>
        )}

        <div className="flex-center">
          <label htmlFor="scale">Zoom: </label>
          <input
            id="scale"
            type="range"
            min="1"
            max="2"
            step="0.01"
            value={scale}
            onChange={(e) => setScale(parseFloat(e.target.value))}
          />
        </div>
        <Button type="submit" onClick={handleSave} fullWidth color="primary" variant="contained" sx={{ mt: 3 }}>
          Save
        </Button>
        <Button
          onClick={() => handleClose(false)}
          fullWidth
          color="secondary"
          variant="contained"
          sx={{ mt: 1, mb: 2 }}
        >
          Cancel
        </Button>
      </Container>
    </div>
  );
}

AvatarUpload.propTypes = {
  handleSaveImage: PropTypes.func,
  handleClose: PropTypes.func,
};

AvatarUpload.defaultProps = {
  handleSaveImage: () => {},
  handleClose: () => {},
};

export default AvatarUpload;
