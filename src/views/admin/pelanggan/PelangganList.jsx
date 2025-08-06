import { useEffect, useState } from 'react';
import { columnsDataPelanggan } from './variables/tableHeader';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Button,
  ButtonGroup,
  Flex,
  IconButton,
  useDisclosure,
} from '@chakra-ui/react';
import { MdAdd, MdDelete, MdEdit } from 'react-icons/md';
import { getPelanggan, deletePelanggan } from 'api/pelangganService';
import DeleteModal from 'components/modal/DeleteModal';
import ColumnTable from 'components/table/ColumnTable';

const PelangganList = () => {
  const navigate = useNavigate();

  const [tableDataColumns, setTableDataColumns] = useState({});
  const [selectedId, setSelectedId] = useState(null);
  const { isOpen, onOpen, onClose } = useDisclosure();

  useEffect(() => {
    getPelanggan().then((res) => {
      const { data } = res.data;

      const formattedData = data.map((item) => ({
        ...item,
        action: (
          <Flex>
            <ButtonGroup spacing="6">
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
                onClick={() => navigate(`/admin/pelanggan/${item.id}/edit`)}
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
      await deletePelanggan(selectedId);
      setTableDataColumns((prev) =>
        prev.filter((item) => item.id !== selectedId),
      );
      onClose();
    } catch (error) {
      console.error('Gagal menghapus pelanggan', error);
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
            onClick={() => navigate('/admin/pelanggan/create')}
          >
            Tambah
          </Button>
        </Flex>
      </Box>

      <ColumnTable
        title="Data Pelanggan"
        columnsData={columnsDataPelanggan}
        tableData={tableDataColumns}
      />

      <DeleteModal isOpen={isOpen} onClose={onClose} onDelete={handleDelete} />
    </Box>
  );
};

export default PelangganList;
