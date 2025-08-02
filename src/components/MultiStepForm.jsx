import React from 'react';
import { useParams } from 'react-router-dom';
import GetStartedPage from '../pages/GetStartedPage';
import CustomizeCardPage from '../pages/CustomizeCardPage';
import ConnectEasierPage from '../pages/ConnectEasierPage';
import ExpandReachPage from '../pages/ExpandReachPage';
import DivWrapper from '../pages/DivWrapper';
import StartWithNamePage from '../pages/StartWithNamePage';

function MultiStepForm() {
  const { pageNum } = useParams(); // Retrieve step from URL

  // Render the appropriate step component based on the step parameter
  let stepComponent;
  switch (pageNum) {
    case '0':
      stepComponent = <StartWithNamePage />;
      break;
    case '1':
      stepComponent = <CustomizeCardPage />;
      break;
    case '2':
      stepComponent = <GetStartedPage />;
      break;
    case '3':
      stepComponent = <ConnectEasierPage />;
      break;
    case '4':
      stepComponent = <ExpandReachPage />;
      break;
    default:
      stepComponent = <div>Step not found</div>;
  }

  return <DivWrapper>{stepComponent}</DivWrapper>;
}

export default MultiStepForm;
