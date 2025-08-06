import { useEffect, useState } from 'react';
import { columnsDataBarang } from './variables/tableHeader';
import { getBarang, deleteBarang } from 'api/barangSerice';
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
import DeleteModal from 'components/modal/DeleteModal';
import ColumnTable from 'components/table/ColumnTable';

const BarangList = () => {
  const navigate = useNavigate();

  const [tableDataColumns, setTableDataColumns] = useState({});
  const [selectedId, setSelectedId] = useState(null);
  const { isOpen, onOpen, onClose } = useDisclosure();

  useEffect(() => {
    getBarang().then((res) => {
      const { data } = res.data;

      const formattedData = data.map((item) => ({
        ...item,
        harga: new Intl.NumberFormat('id-ID', {
          style: 'currency',
          currency: 'IDR',
          minimumFractionDigits: 2,
        }).format(item.harga),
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
                onClick={() => navigate(`/admin/barang/${item.id}/edit`)}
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
      await deleteBarang(selectedId);
      setTableDataColumns((prev) =>
        prev.filter((item) => item.id !== selectedId),
      );
      onClose();
    } catch (error) {
      console.error('Gagal menghapus barang', error);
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
            onClick={() => navigate('/admin/barang/create')}
          >
            Tambah
          </Button>
        </Flex>
      </Box>

      <ColumnTable
        title="Data Barang"
        columnsData={columnsDataBarang}
        tableData={tableDataColumns}
      />

      <DeleteModal isOpen={isOpen} onClose={onClose} onDelete={handleDelete} />
    </Box>
  );
};

export default BarangList;
