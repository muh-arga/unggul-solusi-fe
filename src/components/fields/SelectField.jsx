import {
  FormControl,
  FormLabel,
  Select,
  FormErrorMessage,
  Flex,
} from '@chakra-ui/react';

const SelectField = ({
  label,
  name,
  value,
  onChange,
  placeholder,
  options = [],
  error,
  isDisabled = false,
}) => {
  return (
    <Flex direction="column" mb={'30px'}>
      <FormControl isInvalid={!!error}>
        <FormLabel htmlFor={name}>{label}</FormLabel>
        <Select
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          isDisabled={isDisabled}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </Select>
        {error && <FormErrorMessage>{error}</FormErrorMessage>}
      </FormControl>
    </Flex>
  );
};

export default SelectField;
