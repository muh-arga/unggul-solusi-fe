import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Box, Button, ButtonGroup, VStack } from '@chakra-ui/react';
import { updateBarang, getBarangDetail } from 'api/barangSerice';
import ChakraAlert from 'components/alert/ChakraAlert';
import InputField from 'components/fields/InputField';
import Card from 'components/card/Card';

const BarangEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    kode: '',
    nama: '',
    kategori: '',
    harga: '',
  });

  const [errors, setErrors] = useState({});
  const [alert, setAlert] = useState({ show: false, status: '', message: '' });

  useEffect(() => {
    getBarangDetail(id)
      .then((res) => {
        const barang = res.data.data;
        setForm({
          kode: barang.kode || '',
          nama: barang.nama || '',
          kategori: barang.kategori || '',
          harga: barang.harga || '',
        });
      })
      .catch(() => {
        setAlert({
          show: true,
          status: 'error',
          message: 'Gagal mengambil data barang.',
        });
      });
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setErrors({});
      const response = await updateBarang(id, form);
      const { status, message } = response.data;

      if (status) {
        setAlert({
          show: true,
          status: 'success',
          message: `${message}`,
        });
        navigate('/admin/barang');
      }
    } catch (error) {
      if (error.response?.data?.errors) {
        setErrors(error.response.data.errors);
        setAlert({
          show: true,
          status: 'error',
          message: error.response.data.message,
        });
      } else {
        setAlert({
          show: true,
          status: 'error',
          message: 'Terjadi kesalahan saat mengupdate data.',
        });
      }
    }
  };

  return (
    <Box pt={{ base: '130px', md: '80px', xl: '80px' }}>
      <VStack spacing={4} align="stretch" p={0}>
        {alert.show && (
          <ChakraAlert status={alert.status} message={alert.message} />
        )}
        <Card
          flexDirection="column"
          w="100%"
          overflowX={{ sm: 'scroll', lg: 'hidden' }}
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <InputField
              label="Kode"
              value={form.kode}
              placeholder="BRG_1"
              error={errors.kode}
              readOnly
            />

            <InputField
              label="Nama"
              name="nama"
              value={form.nama}
              onChange={handleChange}
              placeholder="Masukkan nama barang"
              error={errors.nama}
            />

            <InputField
              label="Kategori"
              name="kategori"
              value={form.kategori}
              onChange={handleChange}
              placeholder="Masukkan kategori barang"
              error={errors.kategori}
            />

            <InputField
              label="Harga"
              name="harga"
              type="number"
              value={form.harga}
              onChange={handleChange}
              error={errors.harga}
            />

            <Box mt={4}>
              <ButtonGroup>
                <Button colorScheme="brand" type="submit">
                  Update
                </Button>

                <Button
                  colorScheme="orange"
                  type="button"
                  onClick={() => navigate('/admin/barang')}
                >
                  Kembali
                </Button>
              </ButtonGroup>
            </Box>
          </form>
        </Card>
      </VStack>
    </Box>
  );
};

export default BarangEdit;
