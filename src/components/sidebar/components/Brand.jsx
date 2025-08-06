import React from 'react';

import { Flex, Link, useColorModeValue } from '@chakra-ui/react';

import { HSeparator } from 'components/separator/Separator';

export function SidebarBrand() {
  let logoColor = useColorModeValue('navy.700', 'white');

  return (
    <Flex align="center" direction="column">
      <Link
        color="black"
        href="#"
        bg="inherit"
        borderRadius="inherit"
        fontWeight="bold"
        fontSize="28px"
      >
        UNGGUL SOLUSI
      </Link>
      <HSeparator mb="20px" />
    </Flex>
  );
}

export default SidebarBrand;
