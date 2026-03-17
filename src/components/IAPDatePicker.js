import { DesktopDatePicker } from '@mui/x-date-pickers/DesktopDatePicker';
import { Box, FormLabel, FormHelperText } from '@mui/material';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterMoment } from '@mui/x-date-pickers/AdapterMoment';
import PropTypes from 'prop-types';
import { useState, useCallback, useMemo } from 'react';
import moment from 'moment';

import IAPCalendarIcon from './IAPCalendarIcon';
import styled from '@emotion/styled';

const StyledFormLabel = styled(FormLabel)(({ error }) => ({
  display: "block",
  fontSize: "17px",
  color: error ? "#d32f2f" : "inherit",
  marginBottom: "4px"
}));

const StyledDesktopDatePicker = styled(DesktopDatePicker)(({ error }) => ({
  width: 218,
  marginTop: "10px",
  "& .MuiInputBase-root": {
    backgroundColor: "white",
    borderColor: error ? "#d32f2f" : undefined,
  },
  "& .MuiInputLabel-root": {
    color: "#007DBA",
    opacity: 0.5
  },
  "& .MuiPickersInputBase-sectionsContainer": {
    color: "#007DBA",
    textTransform: "lowercase"
  },
  "& .MuiOutlinedInput-notchedOutline": {
    borderColor: error ? "#d32f2f" : undefined,
  }
}));

const StyledFormHelperText = styled(FormHelperText)(() => ({
  marginTop: "4px",
  marginLeft: "14px",
  fontSize: "0.75rem"
}));

function IAPDatePicker({
  inputLabel,
  value,
  onChange,
  minDate,
  maxDate,
  disabled = false,
  readOnly = false,
  required = false,
  error = false,
  helperText = "",
  errorText = "",
  disableFuture = true,
  disablePast = false,
  format = "DD/MM/YYYY",
  views = ["year", "month", "day"],
  placeholder = "",
  name = "",
  id = "",
  onError = null,
  shouldDisableDate = null,
  ariaLabel = ""
}) {
  const [internalError, setInternalError] = useState(null);

  const momentValue = useMemo(() => {
    if (!value) return null;
    if (moment.isMoment(value)) return value;
    if (typeof value === 'string') {
      const parsed = moment(value, format, true);
      return parsed.isValid() ? parsed : null;
    }
    return moment(value);
  }, [value, format]);

  const momentMinDate = useMemo(() => {
    if (!minDate) return undefined;
    if (moment.isMoment(minDate)) return minDate;
    if (typeof minDate === 'string') {
      return moment(minDate, format, true);
    }
    return moment(minDate);
  }, [minDate, format]);

  const momentMaxDate = useMemo(() => {
    if (!maxDate) return undefined;
    if (moment.isMoment(maxDate)) return maxDate;
    if (typeof maxDate === 'string') {
      return moment(maxDate, format, true);
    }
    return moment(maxDate);
  }, [maxDate, format]);

  const handleChange = useCallback((newValue) => {
    setInternalError(null);
    if (onChange) {
      if (newValue && moment.isMoment(newValue) && newValue.isValid()) {
        onChange(newValue.format(format));
      } else {
        onChange(newValue);
      }
    }
  }, [onChange, format]);

  const handleError = useCallback((reason) => {
    setInternalError(reason);
    if (onError) {
      onError(reason);
    }
  }, [onError]);

  const hasError = error || !!internalError;
  const displayHelperText = errorText || (internalError && getErrorMessage(internalError)) || helperText;

  return (
    <Box sx={{ width: "100%", maxWidth: 218 }} mr={1}>
      {inputLabel && (
        <StyledFormLabel error={hasError} required={required}>
          {inputLabel}
        </StyledFormLabel>
      )}
      <LocalizationProvider dateAdapter={AdapterMoment} adapterLocale='en-gb'>
        <StyledDesktopDatePicker
          value={momentValue}
          onChange={handleChange}
          onError={handleError}
          minDate={momentMinDate}
          maxDate={momentMaxDate}
          disabled={disabled}
          readOnly={readOnly}
          disableFuture={disableFuture}
          disablePast={disablePast}
          shouldDisableDate={shouldDisableDate}
          views={views}
          format={format}
          error={hasError}
          slots={{
            openPickerIcon: IAPCalendarIcon
          }}
          slotProps={{
            textField: {
              size: "small",
              fullWidth: true,
              error: hasError,
              required: required,
              placeholder: placeholder,
              name: name,
              id: id || name,
              inputProps: {
                'aria-label': ariaLabel || inputLabel || 'Date picker',
                'aria-required': required,
                'aria-invalid': hasError,
                'aria-describedby': displayHelperText ? `${id || name}-helper-text` : undefined
              }
            }
          }}
        />
      </LocalizationProvider>
      {displayHelperText && (
        <StyledFormHelperText
          error={hasError}
          id={`${id || name}-helper-text`}
        >
          {displayHelperText}
        </StyledFormHelperText>
      )}
    </Box>
  );
}

function getErrorMessage(error) {
  switch (error) {
    case 'minDate':
      return 'Date is before minimum allowed date';
    case 'maxDate':
      return 'Date is after maximum allowed date';
    case 'invalidDate':
      return 'Invalid date format';
    case 'disableFuture':
      return 'Future dates are not allowed';
    case 'disablePast':
      return 'Past dates are not allowed';
    case 'shouldDisableDate':
      return 'This date is not allowed';
    default:
      return 'Invalid date';
  }
}

IAPDatePicker.propTypes = {
  inputLabel: PropTypes.string,
  value: PropTypes.any,
  onChange: PropTypes.func,
  minDate: PropTypes.any,
  maxDate: PropTypes.any,
  disabled: PropTypes.bool,
  readOnly: PropTypes.bool,
  required: PropTypes.bool,
  error: PropTypes.bool,
  helperText: PropTypes.string,
  errorText: PropTypes.string,
  disableFuture: PropTypes.bool,
  disablePast: PropTypes.bool,
  format: PropTypes.string,
  views: PropTypes.arrayOf(PropTypes.oneOf(['year', 'month', 'day'])),
  placeholder: PropTypes.string,
  name: PropTypes.string,
  id: PropTypes.string,
  onError: PropTypes.func,
  shouldDisableDate: PropTypes.func,
  ariaLabel: PropTypes.string
};

export default IAPDatePicker;
