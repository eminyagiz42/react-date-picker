import { useState } from 'react';

import { Container, Box, Button, Typography } from '@mui/material';
import moment from 'moment';
import IAPDatePicker from './components/IAPDatePicker';
import styled from '@emotion/styled';
import './App.css';

function App() {
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(moment().subtract("day", 1));

  const handleSubmit = () => {
    console.log('Start Date:', startDate ? startDate : 'Not selected');
    console.log('End Date:', endDate ? endDate : 'Not selected');
    alert(`Start Date: ${startDate ? startDate : 'Not selected'}\nEnd Date: ${endDate ? endDate : 'Not selected'}`);
  };

  const StyledButton = styled(Button)(({ theme }) => ({
    marginTop: "32px",
    width: "6rem",
    height: "2.5rem",
  }));

  return (

    <div className="app-container">
      <Container >
        <Box className="form-background">

          <Typography variant="h4" component="h1" gutterBottom align="center">
            Date Selection Form
          </Typography>

          <Box sx={{ display: 'flex', gap: 5, marginTop: 3 }}>
            <IAPDatePicker
              inputLabel={"Start Date"}
              value={startDate}
              onChange={(newValue) => setStartDate(newValue)}
              maxDate={endDate}
            />

            <IAPDatePicker
              inputLabel={"End Date"}
              value={endDate}
              onChange={(newValue) => setEndDate(newValue)}
              minDate={startDate}
            />

            <StyledButton mr={1} ml={4}
              variant="contained"
              color="primary"
              size="small"
              onClick={handleSubmit} >
              Submit
            </StyledButton>

          </Box>


        </Box>
      </Container>
    </div>
  );
}

export default App;
