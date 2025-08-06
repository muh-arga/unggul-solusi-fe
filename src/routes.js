import React from 'react';

import { Icon } from '@chakra-ui/react';
import {
  MdAttachMoney,
  MdGroups,
  MdInventory,
} from 'react-icons/md';

import BarangList from 'views/admin/barang/BarangList';
import BarangCreate from 'views/admin/barang/BarangCreate';
import BarangEdit from 'views/admin/barang/EditBarang';
import PelangganList from 'views/admin/pelanggan/PelangganList';
import PelangganCreate from 'views/admin/pelanggan/PelangganCreate';
import PelangganEdit from 'views/admin/pelanggan/PelangganEdit';
import PenjualanList from 'views/admin/penjualan/PenjualanList';
import PenjualanCreate from 'views/admin/penjualan/PenjualanCreate';
import PenjualanEdit from 'views/admin/penjualan/PenjualanEdit';
import PenjualanDetail from 'views/admin/penjualan/PenjualanDetail';

const routes = [
  {
    name: 'Barang',
    layout: '/admin',
    path: '/barang',
    icon: <Icon as={MdInventory} width="20px" height="20px" color="inherit" />,
    component: <BarangList />,
  },
  {
    name: 'Create Barang',
    layout: '/admin',
    path: '/barang/create',
    icon: <Icon as={MdInventory} width="20px" height="20px" color="inherit" />,
    component: <BarangCreate />,
    invisible: true
  },
  {
    name: 'Edit Barang',
    layout: '/admin',
    path: '/barang/:id/edit',
    icon: <Icon as={MdInventory} width="20px" height="20px" color="inherit" />,
    component: <BarangEdit />,
    invisible: true
  },

  {
    name: 'Pelanggan',
    layout: '/admin',
    path: '/pelanggan',
    icon: <Icon as={MdGroups} width="20px" height="20px" color="inherit" />,
    component: <PelangganList />,
  },
  {
    name: 'Create Pelanggan',
    layout: '/admin',
    path: '/pelanggan/create',
    icon: <Icon as={MdGroups} width="20px" height="20px" color="inherit" />,
    component: <PelangganCreate />,
    invisible: true
  },
  {
    name: 'Edit Pelanggan',
    layout: '/admin',
    path: '/pelanggan/:id/edit',
    icon: <Icon as={MdGroups} width="20px" height="20px" color="inherit" />,
    component: <PelangganEdit />,
    invisible: true
  },

  {
    name: 'Penjualan',
    layout: '/admin',
    path: '/penjualan',
    icon: <Icon as={MdAttachMoney} width="20px" height="20px" color="inherit" />,
    component: <PenjualanList />,
  },
  {
    name: 'Create Penjualan',
    layout: '/admin',
    path: '/penjualan/create',
    icon: <Icon as={MdAttachMoney} width="20px" height="20px" color="inherit" />,
    component: <PenjualanCreate />,
    invisible: true
  },
  {
    name: 'Edit Penjualan',
    layout: '/admin',
    path: '/penjualan/:id/edit',
    icon: <Icon as={MdAttachMoney} width="20px" height="20px" color="inherit" />,
    component: <PenjualanEdit />,
    invisible: true
  },

  {
    name: 'Detail Penjualan',
    layout: '/admin',
    path: '/penjualan/:id/detail',
    icon: <Icon as={MdAttachMoney} width="20px" height="20px" color="inherit" />,
    component: <PenjualanDetail />,
    invisible: true
  },
];

export default routes;
