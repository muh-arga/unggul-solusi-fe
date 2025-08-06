import { useEffect, useState } from 'react';
import { columnsDataPenjualan } from './variables/tableHeader';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Button,
  ButtonGroup,
  Flex,
  IconButton,
  useDisclosure,
} from '@chakra-ui/react';
import { MdAdd, MdDelete, MdEdit, MdVisibility } from 'react-icons/md';
import { getPenjualan, deletePenjualan } from 'api/penjualanService';
import ColumnTable from 'components/table/ColumnTable';
import DeleteModal from 'components/modal/DeleteModal';

const PenjualanList = () => {
  const navigate = useNavigate();

  const [tableDataColumns, setTableDataColumns] = useState({});
  const [selectedId, setSelectedId] = useState(null);
  const { isOpen, onOpen, onClose } = useDisclosure();

  useEffect(() => {
    getPenjualan().then((res) => {
      const { data } = res.data;

      const formattedData = data.map((item) => ({
        ...item,
        pelanggan: (
          item.pelanggan?.nama
        ),
        subtotal: new Intl.NumberFormat('id-ID', {
          style: 'currency',
          currency: 'IDR',
          minimumFractionDigits: 2,
        }).format(item.subtotal),
        action: (
          <Flex>
            <ButtonGroup spacing="6">
              <IconButton
                colorScheme="brand"
                borderRadius="10px"
                fontSize="20px"
                icon={<MdVisibility />}
                onClick={() => navigate(`/admin/penjualan/${item.id}/detail`)}
              />

              <IconButton
                colorScheme="red"
                borderRadius="10px"
                fontSize="20px"
                icon={<MdDelete />}
                onClick={() => {
                  setSelectedId(item.id);
                  onOpen();
                }}
              />

              <IconButton
                colorScheme="orange"
                borderRadius="10px"
                fontSize="20px"
                icon={<MdEdit />}
                onClick={() => navigate(`/admin/penjualan/${item.id}/edit`)}
              />
            </ButtonGroup>
          </Flex>
        ),
      }));

      setTableDataColumns(formattedData);
    });
  }, []);

  const handleDelete = async () => {
    try {
      await deletePenjualan(selectedId);
      setTableDataColumns((prev) =>
        prev.filter((item) => item.id !== selectedId),
      );
      onClose();
    } catch (error) {
      console.error('Gagal menghapus penjualan', error);
      onClose();
    }
  };

  return (
    <Box pt={{ base: '130px', md: '80px', xl: '80px' }}>
      <Box pb={4}>
        <Flex>
          <Button
            leftIcon={<MdAdd />}
            variant="brand"
            onClick={() => navigate('/admin/penjualan/create')}
          >
            Tambah
          </Button>
        </Flex>
      </Box>

      <ColumnTable
        title="Data Penjualan"
        columnsData={columnsDataPenjualan}
        tableData={tableDataColumns}
      />

      <DeleteModal isOpen={isOpen} onClose={onClose} onDelete={handleDelete} />
    </Box>
  );
};

export default PenjualanList;
