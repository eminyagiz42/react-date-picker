import { useMemo } from 'react';
import { DesktopDatePicker } from '@mui/x-date-pickers/DesktopDatePicker';
import { Box, FormLabel } from '@mui/material';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterMoment } from '@mui/x-date-pickers/AdapterMoment';

import IAPCalendarIcon from './IAPCalendarIcon';
import styled from '@emotion/styled';
import moment from 'moment';



 const StyledFormLabel = styled(FormLabel)(({theme}) => ({
    display: "block", 
    fontSize: "17px" 
  }));

   const StyledDesktopDatePicker = styled(DesktopDatePicker)(({theme}) => ({
    width: 218,
    marginTop: "10px",
    "& .MuiPickersInputBase-root": {
      backgroundColor: "white",
    },
    "& .MuiInputLabel-root": {
      color: "#007DBA",
      opacity: 0.5
    },    
    "& .MuiPickersInputBase-sectionsContainer": {
      color: "#007DBA",
      textTransform: "lowercase"

    },
  }));



function 
IAPDatePicker({ inputLabel, value, onChange, minDate, maxDate, name = "" }) {

  const pickerValue = useMemo(() => {
    if (!value) return null;

    if (moment.isMoment(value)) {
      return value.isValid() ? value : null;
    }

    if (value instanceof Date) {
      const m = moment(value);
      return m.isValid() ? m : null;
    }

    const m = moment(value, "DD/MM/YYYY", true);
    return m.isValid() ? m : null;
  }, [value]);

  const handleChange = (newValue) => {
    if (typeof onChange !== "function") return;

    const formatted = newValue && moment.isMoment(newValue) && newValue.isValid()
      ? newValue.format("DD/MM/YYYY")
      : null;

    onChange(formatted);
  };

  return (
    <>
   <Box sx={{ width:" %20"}} mr={1} >
      {inputLabel && <StyledFormLabel > {inputLabel}  </StyledFormLabel>}
      <LocalizationProvider dateAdapter={AdapterMoment} adapterLocale='en-gb'>
          <StyledDesktopDatePicker
            value={pickerValue}
            onChange={handleChange}
            minDate={minDate}
            maxDate={maxDate}
            disableFuture
            views={["year", "month", "day"]}
            format="DD/MM/YYYY"
            slots={{
              openPickerIcon: IAPCalendarIcon
            }}
            slotProps={{
              textField: {
                size: "small",
                fullWidth: true,
    
              }
            }}
          />
      </LocalizationProvider>
        </Box>
    </>
  );
}

export default IAPDatePicker;
