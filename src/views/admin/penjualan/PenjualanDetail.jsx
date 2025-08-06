import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Box,
  Heading,
  Text,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  Button,
} from '@chakra-ui/react';
import { getPenjualanDetail } from 'api/penjualanService';
import Card from 'components/card/Card';

const PenjualanDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [alert, setAlert] = useState({ show: false, status: '', message: '' });

  useEffect(() => {
    getPenjualanDetail(id)
      .then((res) => {
        setData(res.data.data);
      })
      .catch((err) => {
        setAlert({
          show: true,
          status: 'error',
          message: 'Gagal mengambil data penjualan',
        });
      });
  }, [id]);

  if (!data) return null;

  return (
    <Box pt={{ base: '130px', md: '80px', xl: '80px' }}>
      <Card>
        <Heading size="md" mb={4}>
          Detail Penjualan
        </Heading>

        <Text>
          <strong>ID Nota:</strong> {data.id_nota}
        </Text>
        <Text>
          <strong>Tanggal:</strong> {data.tgl}
        </Text>
        <Text>
          <strong>Pelanggan:</strong> {data.pelanggan?.nama}
        </Text>
        <Text>
          <strong>Subtotal:</strong> Rp{' '}
          {Number(data.subtotal).toLocaleString('id-ID')}
        </Text>

        <Box mt={6}>
          <Table variant="simple">
            <Thead>
              <Tr>
                <Th>No</Th>
                <Th>Barang</Th>
                <Th>Kode</Th>
                <Th isNumeric>Harga</Th>
                <Th isNumeric>Qty</Th>
                <Th isNumeric>Subtotal</Th>
              </Tr>
            </Thead>
            <Tbody>
              {data.item_penjualan.map((item, idx) => (
                <Tr key={idx}>
                  <Td>{idx + 1}</Td>
                  <Td>{item.kode_barang}</Td>
                  <Td>{item.barang?.nama}</Td>
                  <Td isNumeric>
                    Rp {Number(item.barang?.harga).toLocaleString('id-ID')}
                  </Td>
                  <Td isNumeric>{item.qty}</Td>
                  <Td isNumeric>
                    Rp{' '}
                    {Number(item.qty * item.barang?.harga).toLocaleString(
                      'id-ID',
                    )}
                  </Td>
                </Tr>
              ))}
            </Tbody>
          </Table>
        </Box>

        <Box mt={4}>
          <Button
            onClick={() => navigate('/admin/penjualan')}
            colorScheme="orange"
          >
            Kembali
          </Button>
        </Box>
      </Card>
    </Box>
  );
};

export default PenjualanDetail;
