// Chakra imports
import {
  Flex,
  FormLabel,
  Input,
  Text,
  useColorModeValue,
} from "@chakra-ui/react";
import React from "react";

export default function Default(props) {
  const {
    id,
    label,
    extra,
    placeholder,
    type,
    mb,
    error,
    readOnly=false,
    ...rest
  } = props;

  const textColorPrimary = useColorModeValue("secondaryGray.900", "white");
  const errorColor = useColorModeValue("red.500", "red.300");

  return (
    <Flex direction="column" mb={mb ?? "30px"}>
      <FormLabel
        display="flex"
        ms="10px"
        htmlFor={id}
        fontSize="sm"
        color={textColorPrimary}
        fontWeight="bold"
        _hover={{ cursor: "pointer" }}
      >
        {label}
        {extra && (
          <Text fontSize="sm" fontWeight="400" ms="2px">
            {extra}
          </Text>
        )}
      </FormLabel>

      <Input
        {...rest}
        type={type}
        id={id}
        isInvalid={!!error}
        fontWeight="500"
        variant="main"
        placeholder={placeholder}
        _placeholder={{ fontWeight: "400", color: "secondaryGray.600" }}
        h="44px"
        maxH="44px"
        readOnly={readOnly}
      />

      {error && (
        <Text fontSize="sm" color={errorColor} mt="5px" ms="10px">
          {error}
        </Text>
      )}
    </Flex>
  );
}
